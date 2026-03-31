// ─────────────────────────────────────────────
// Shared DynamoDB DocumentClient
// Instantiated once per Lambda container (connection reuse)
// ─────────────────────────────────────────────

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

const raw = new DynamoDBClient({
  region: process.env.AWS_REGION ?? 'us-east-1',
  // When running locally via sam local, override endpoint
  ...(process.env.DYNAMODB_ENDPOINT && {
    endpoint: process.env.DYNAMODB_ENDPOINT,
  }),
});

export const ddb = DynamoDBDocumentClient.from(raw, {
  marshallOptions: {
    // Store JS undefined as DynamoDB NULL rather than omitting the field
    convertEmptyValues: false,
    removeUndefinedValues: true,
  },
  unmarshallOptions: {
    wrapNumbers: false,
  },
});

export const TABLES = {
  products: process.env.PRODUCTS_TABLE ?? 'TechCart-Products',
  cart:     process.env.CART_TABLE     ?? 'TechCart-Cart',
  orders:   process.env.ORDERS_TABLE   ?? 'TechCart-Orders',
};
