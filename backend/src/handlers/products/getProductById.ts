import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { GetCommand } from '@aws-sdk/lib-dynamodb';
import { ddb, TABLES } from '../../lib/dynamo';
import { createLogger } from '../../lib/logger';
import { ok, notFound, badRequest, serverError } from '../../lib/response';
import { Product } from '../../types';

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const log = createLogger('getProductById', event.requestContext.requestId);
  const start = Date.now();

  const productId = event.pathParameters?.productId;

  if (!productId) {
    return badRequest('productId is required');
  }

  log.info({ action: 'GET_PRODUCT', productId });

  try {
    const result = await ddb.send(new GetCommand({
      TableName: TABLES.products,
      Key: { productId },
    }));

    if (!result.Item) {
      log.warn({ action: 'PRODUCT_NOT_FOUND', productId });
      return notFound(`Product ${productId} not found`);
    }

    const product = result.Item as Product;

    log.info({ action: 'GET_PRODUCT_SUCCESS', productId, durationMs: Date.now() - start });

    return ok(product);
  } catch (err) {
    log.error({ action: 'GET_PRODUCT_ERROR', productId, error: String(err), durationMs: Date.now() - start });
    return serverError('Failed to fetch product', event.requestContext.requestId);
  }
};
