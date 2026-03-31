import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { ScanCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { ddb, TABLES } from '../../lib/dynamo';
import { createLogger } from '../../lib/logger';
import { ok, serverError } from '../../lib/response';
import { Product, SearchResponse } from '../../types';

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const log = createLogger('searchProducts', event.requestContext.requestId);
  const start = Date.now();

  const q        = event.queryStringParameters?.q?.toLowerCase();
  const category = event.queryStringParameters?.category;
  const minPrice = event.queryStringParameters?.minPrice ? Number(event.queryStringParameters.minPrice) : undefined;
  const maxPrice = event.queryStringParameters?.maxPrice ? Number(event.queryStringParameters.maxPrice) : undefined;

  log.info({ action: 'SEARCH_PRODUCTS', q, category, minPrice, maxPrice });

  try {
    let items: Product[];

    if (category) {
      // Use GSI when category is provided — more efficient
      const result = await ddb.send(new QueryCommand({
        TableName: TABLES.products,
        IndexName: 'CategoryIndex',
        KeyConditionExpression: 'category = :cat',
        ExpressionAttributeValues: { ':cat': category },
      }));
      items = (result.Items ?? []) as Product[];
    } else {
      // Full scan when searching without category
      const result = await ddb.send(new ScanCommand({
        TableName: TABLES.products,
      }));
      items = (result.Items ?? []) as Product[];
    }

    // In-Lambda filtering for keyword and price range
    // (Acceptable at demo scale — teaches CloudWatch scan cost impact)
    if (q) {
      items = items.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    if (minPrice !== undefined) {
      items = items.filter(p => p.price >= minPrice);
    }

    if (maxPrice !== undefined) {
      items = items.filter(p => p.price <= maxPrice);
    }

    const response: SearchResponse = {
      query: q ?? '',
      ...(category  && { category }),
      ...(minPrice  !== undefined && { minPrice }),
      ...(maxPrice  !== undefined && { maxPrice }),
      results: items,
      count: items.length,
    };

    log.info({ action: 'SEARCH_SUCCESS', resultCount: items.length, durationMs: Date.now() - start });

    return ok(response);
  } catch (err) {
    log.error({ action: 'SEARCH_ERROR', error: String(err), durationMs: Date.now() - start });
    return serverError('Search failed', event.requestContext.requestId);
  }
};
