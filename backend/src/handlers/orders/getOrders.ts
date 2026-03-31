import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { QueryCommand } from '@aws-sdk/lib-dynamodb';
import { ddb, TABLES } from '../../lib/dynamo';
import { createLogger } from '../../lib/logger';
import { ok, badRequest, serverError } from '../../lib/response';
import { Order, OrderHistoryResponse, OrderSummary } from '../../types';

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const log = createLogger('getOrders', event.requestContext.requestId);
  const start = Date.now();

  const userId = event.pathParameters?.userId;

  if (!userId) {
    return badRequest('userId is required');
  }

  log.info({ action: 'GET_ORDERS', userId });

  try {
    const result = await ddb.send(new QueryCommand({
      TableName: TABLES.orders,
      IndexName: 'UserOrdersIndex',
      KeyConditionExpression: 'userId = :uid',
      ExpressionAttributeValues: { ':uid': userId },
      ScanIndexForward: false, // Most recent orders first
    }));

    const orders = (result.Items ?? []) as Order[];

    const summaries: OrderSummary[] = orders.map(o => ({
      orderId:           o.orderId,
      total:             o.total,
      itemCount:         o.itemCount,
      status:            o.status,
      createdAt:         o.createdAt,
      estimatedDelivery: o.estimatedDelivery,
    }));

    const response: OrderHistoryResponse = {
      userId,
      orders: summaries,
      count: summaries.length,
    };

    log.info({ action: 'GET_ORDERS_SUCCESS', userId, count: summaries.length, durationMs: Date.now() - start });

    return ok(response);
  } catch (err) {
    log.error({ action: 'GET_ORDERS_ERROR', userId, error: String(err), durationMs: Date.now() - start });
    return serverError('Failed to fetch orders', event.requestContext.requestId);
  }
};
