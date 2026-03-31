import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { PutCommand, DeleteCommand, QueryCommand, GetCommand } from '@aws-sdk/lib-dynamodb';
import { ddb, TABLES } from '../../lib/dynamo';
import { createLogger } from '../../lib/logger';
import { ok, badRequest, notFound, serverError } from '../../lib/response';
import { AddToCartRequest, CartItem, CartItemEnriched, CartResponse, Product } from '../../types';

// Cart TTL: 30 days from now
const CART_TTL_SECONDS = 30 * 24 * 60 * 60;

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const log = createLogger('addToCart', event.requestContext.requestId);
  const start = Date.now();

  const userId = event.pathParameters?.userId;

  if (!userId) {
    return badRequest('userId is required');
  }

  let body: AddToCartRequest;
  try {
    body = JSON.parse(event.body ?? '{}');
  } catch {
    return badRequest('Invalid JSON body');
  }

  const { productId, quantity } = body;

  if (!productId || typeof productId !== 'string') {
    return badRequest('productId is required');
  }

  if (!quantity || typeof quantity !== 'number' || quantity < 1 || !Number.isInteger(quantity)) {
    return badRequest('quantity must be a positive integer');
  }

  log.info({ action: 'ADD_TO_CART', userId, productId, quantity });

  try {
    // Verify product exists
    const productResult = await ddb.send(new GetCommand({
      TableName: TABLES.products,
      Key: { productId },
    }));

    if (!productResult.Item) {
      return notFound(`Product ${productId} not found`);
    }

    const product = productResult.Item as Product;

    if (quantity === 0) {
      // quantity=0 removes item from cart
      await ddb.send(new DeleteCommand({
        TableName: TABLES.cart,
        Key: { userId, productId },
      }));
    } else {
      const cartItem: CartItem = {
        userId,
        productId,
        quantity,
        addedAt: new Date().toISOString(),
        expiresAt: Math.floor(Date.now() / 1000) + CART_TTL_SECONDS,
      };

      await ddb.send(new PutCommand({
        TableName: TABLES.cart,
        Item: cartItem,
      }));
    }

    // Return updated cart
    const cartResult = await ddb.send(new QueryCommand({
      TableName: TABLES.cart,
      KeyConditionExpression: 'userId = :uid',
      ExpressionAttributeValues: { ':uid': userId },
    }));

    const cartItems = (cartResult.Items ?? []) as CartItem[];

    const enriched: CartItemEnriched[] = await Promise.all(
      cartItems.map(async (item) => {
        let p: Product | undefined;
        if (item.productId === productId) {
          p = product;
        } else {
          const r = await ddb.send(new GetCommand({
            TableName: TABLES.products,
            Key: { productId: item.productId },
          }));
          p = r.Item as Product | undefined;
        }
        return {
          productId: item.productId,
          name:      p?.name     ?? 'Unknown',
          category:  p?.category ?? 'unknown',
          price:     p?.price    ?? 0,
          quantity:  item.quantity,
          subtotal:  Math.round((p?.price ?? 0) * item.quantity * 100) / 100,
          imageUrl:  p?.imageUrl ?? '',
        };
      })
    );

    const total = enriched.reduce((sum, i) => sum + i.subtotal, 0);

    const response: CartResponse = {
      userId,
      items: enriched,
      itemCount: enriched.reduce((sum, i) => sum + i.quantity, 0),
      total: Math.round(total * 100) / 100,
      updatedAt: new Date().toISOString(),
    };

    log.info({ action: 'ADD_TO_CART_SUCCESS', userId, productId, quantity, total: response.total, durationMs: Date.now() - start });

    return ok(response);
  } catch (err) {
    log.error({ action: 'ADD_TO_CART_ERROR', userId, productId, error: String(err), durationMs: Date.now() - start });
    return serverError('Failed to update cart', event.requestContext.requestId);
  }
};
