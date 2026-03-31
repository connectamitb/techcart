import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { QueryCommand, GetCommand } from '@aws-sdk/lib-dynamodb';
import { ddb, TABLES } from '../../lib/dynamo';
import { createLogger } from '../../lib/logger';
import { ok, badRequest, serverError } from '../../lib/response';
import { CartItem, CartItemEnriched, CartResponse, Product } from '../../types';

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const log = createLogger('getCart', event.requestContext.requestId);
  const start = Date.now();

  const userId = event.pathParameters?.userId;

  if (!userId) {
    return badRequest('userId is required');
  }

  log.info({ action: 'GET_CART', userId });

  try {
    // Fetch all cart items for this user
    const cartResult = await ddb.send(new QueryCommand({
      TableName: TABLES.cart,
      KeyConditionExpression: 'userId = :uid',
      ExpressionAttributeValues: { ':uid': userId },
    }));

    const cartItems = (cartResult.Items ?? []) as CartItem[];

    if (cartItems.length === 0) {
      const empty: CartResponse = {
        userId,
        items: [],
        itemCount: 0,
        total: 0,
        updatedAt: new Date().toISOString(),
      };
      return ok(empty);
    }

    // Enrich each cart item with product details
    const enriched: CartItemEnriched[] = await Promise.all(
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
          imageUrl:  product?.imageUrl ?? '',
        };
      })
    );

    const total = enriched.reduce((sum, item) => sum + item.subtotal, 0);

    const response: CartResponse = {
      userId,
      items: enriched,
      itemCount: enriched.reduce((sum, item) => sum + item.quantity, 0),
      total: Math.round(total * 100) / 100,
      updatedAt: new Date().toISOString(),
    };

    log.info({ action: 'GET_CART_SUCCESS', userId, itemCount: enriched.length, total: response.total, durationMs: Date.now() - start });

    return ok(response);
  } catch (err) {
    log.error({ action: 'GET_CART_ERROR', userId, error: String(err), durationMs: Date.now() - start });
    return serverError('Failed to fetch cart', event.requestContext.requestId);
  }
};
