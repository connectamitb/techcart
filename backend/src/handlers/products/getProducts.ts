import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { ScanCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { ddb, TABLES } from '../../lib/dynamo';
import { createLogger } from '../../lib/logger';
import { ok, serverError } from '../../lib/response';
import { Product, ProductListResponse } from '../../types';

const CATEGORIES = ['headphones', 'keyboards', 'mice', 'monitors', 'webcams', 'speakers', 'chargers', 'accessories'];
const PAGE_SIZE = 12;

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const log = createLogger('getProducts', event.requestContext.requestId);
  const start = Date.now();

  try {
    const category = event.queryStringParameters?.category;
    const featuredOnly = event.queryStringParameters?.featured === 'true';
    const lastKey = event.queryStringParameters?.lastKey;

    log.info({ action: 'LIST_PRODUCTS', category, featuredOnly });

    let items: Product[];

    if (category && CATEGORIES.includes(category)) {
      // Use CategoryIndex GSI for category filter
      const result = await ddb.send(new QueryCommand({
        TableName: TABLES.products,
        IndexName: 'CategoryIndex',
        KeyConditionExpression: 'category = :cat',
        ExpressionAttributeValues: { ':cat': category },
        Limit: PAGE_SIZE,
        ...(lastKey && { ExclusiveStartKey: { productId: lastKey, category } }),
      }));
      items = (result.Items ?? []) as Product[];
    } else {
      // Full scan for "all products" — acceptable at demo scale
      const result = await ddb.send(new ScanCommand({
        TableName: TABLES.products,
        Limit: PAGE_SIZE,
        ...(featuredOnly && {
          FilterExpression: 'featured = :f',
          ExpressionAttributeValues: { ':f': true },
        }),
        ...(lastKey && { ExclusiveStartKey: { productId: lastKey } }),
      }));
      items = (result.Items ?? []) as Product[];
    }

    const response: ProductListResponse = {
      items,
      count: items.length,
      ...(items.length === PAGE_SIZE && { lastEvaluatedKey: items[items.length - 1]?.productId }),
    };

    log.info({ action: 'LIST_PRODUCTS_SUCCESS', count: items.length, durationMs: Date.now() - start });

    return ok(response);
  } catch (err) {
    log.error({ action: 'LIST_PRODUCTS_ERROR', error: String(err), durationMs: Date.now() - start });
    return serverError('Failed to fetch products', event.requestContext.requestId);
  }
};
