import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { QueryCommand, GetCommand, PutCommand, DeleteCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { v4 as uuidv4 } from 'uuid';
import { ddb, TABLES } from '../../lib/dynamo';
import { createLogger } from '../../lib/logger';
import { created, badRequest, serverError } from '../../lib/response';
import { CartItem, CreateOrderRequest, Order, OrderLineItem, Product } from '../../types';

function estimatedDelivery(): string {
  const d = new Date();
  d.setDate(d.getDate() + 4); // 4 business days
  return d.toISOString().split('T')[0];
}

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const log = createLogger('createOrder', event.requestContext.requestId);
  const start = Date.now();

  let body: CreateOrderRequest;
  try {
    body = JSON.parse(event.body ?? '{}');
  } catch {
    return badRequest('Invalid JSON body');
  }

  const { userId } = body;

  if (!userId || typeof userId !== 'string') {
    return badRequest('userId is required');
  }

  log.info({ action: 'CREATE_ORDER', userId });

  try {
    // 1. Fetch user's cart
    const cartResult = await ddb.send(new QueryCommand({
      TableName: TABLES.cart,
      KeyConditionExpression: 'userId = :uid',
      ExpressionAttributeValues: { ':uid': userId },
    }));

    const cartItems = (cartResult.Items ?? []) as CartItem[];

    if (cartItems.length === 0) {
      return badRequest('Cart is empty — add items before placing an order');
    }

    // 2. Build order line items with current product prices
    const lineItems: OrderLineItem[] = await Promise.all(
      cartItems.map(async (cartItem) => {
        const productResult = await ddb.send(new GetCommand({
          TableName: TABLES.products,
          Key: { productId: cartItem.productId },
        }));
        const product = productResult.Item as Product | undefined;

        return {
          productId: cartItem.productId,
          name:      product?.name     ?? 'Unknown Product',
          category:  product?.category ?? 'unknown',
          price:     product?.price    ?? 0,
          quantity:  cartItem.quantity,
          subtotal:  Math.round((product?.price ?? 0) * cartItem.quantity * 100) / 100,
        };
      })
    );

    const total = lineItems.reduce((sum, item) => sum + item.subtotal, 0);
    const orderId = `ord-${uuidv4().replace(/-/g, '').slice(0, 8)}`;
    const now = new Date().toISOString();

    const order: Order = {
      orderId,
      userId,
      items: lineItems,
      itemCount: lineItems.reduce((sum, i) => sum + i.quantity, 0),
      total: Math.round(total * 100) / 100,
      status: 'CONFIRMED',
      createdAt: now,
      estimatedDelivery: estimatedDelivery(),
    };

    // 3. Save order
    await ddb.send(new PutCommand({
      TableName: TABLES.orders,
      Item: order,
    }));

    // 4. Decrement stock for each product
    await Promise.all(
      lineItems.map(item =>
        ddb.send(new UpdateCommand({
          TableName: TABLES.products,
          Key: { productId: item.productId },
          UpdateExpression: 'SET stock = stock - :qty',
          ConditionExpression: 'stock >= :qty',
          ExpressionAttributeValues: { ':qty': item.quantity },
        })).catch(() => {
          // Best-effort stock decrement — don't fail the order if stock is stale
          log.warn({ action: 'STOCK_DECREMENT_SKIP', productId: item.productId });
        })
      )
    );

    // 5. Clear the user's cart
    await Promise.all(
      cartItems.map(item =>
        ddb.send(new DeleteCommand({
          TableName: TABLES.cart,
          Key: { userId, productId: item.productId },
        }))
      )
    );

    log.info({
      action: 'CREATE_ORDER_SUCCESS',
      orderId,
      userId,
      itemCount: order.itemCount,
      total: order.total,
      durationMs: Date.now() - start,
    });

    return created(order);
  } catch (err) {
    log.error({ action: 'CREATE_ORDER_ERROR', userId, error: String(err), durationMs: Date.now() - start });
    return serverError('Failed to create order', event.requestContext.requestId);
  }
};
