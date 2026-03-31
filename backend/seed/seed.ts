#!/usr/bin/env ts-node
/**
 * TechCart seed script — loads 20 products into DynamoDB
 *
 * Usage:
 *   PRODUCTS_TABLE=TechCart-Products npx ts-node seed/seed.ts
 *
 * Prerequisites:
 *   - AWS CLI configured (aws configure)
 *   - DynamoDB table deployed (sam deploy must complete first)
 */

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, ScanCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import * as products from './products.json';

const TABLE = process.env.PRODUCTS_TABLE ?? 'TechCart-Products';
const REGION = process.env.AWS_REGION ?? 'us-east-1';

const client = new DynamoDBClient({ region: REGION });
const ddb = DynamoDBDocumentClient.from(client);

async function clearExisting(): Promise<void> {
  console.log(`Clearing existing products from ${TABLE}...`);
  const scan = await ddb.send(new ScanCommand({ TableName: TABLE, ProjectionExpression: 'productId' }));
  const items = scan.Items ?? [];

  if (items.length === 0) {
    console.log('  Table is already empty.');
    return;
  }

  await Promise.all(
    items.map(item =>
      ddb.send(new DeleteCommand({ TableName: TABLE, Key: { productId: item.productId } }))
    )
  );
  console.log(`  Deleted ${items.length} existing products.`);
}

async function seedProducts(): Promise<void> {
  console.log(`Seeding ${products.length} products into ${TABLE}...`);

  let count = 0;
  for (const product of products) {
    await ddb.send(new PutCommand({ TableName: TABLE, Item: product }));
    count++;
    console.log(`  ✓ [${count}/${products.length}] ${product.productId}: ${product.name}`);
  }
}

async function main(): Promise<void> {
  console.log('\nTechCart Seed Script');
  console.log('====================');
  console.log(`Region: ${REGION}`);
  console.log(`Table:  ${TABLE}\n`);

  try {
    await clearExisting();
    await seedProducts();
    console.log(`\nDone! ${products.length} products loaded successfully.\n`);
  } catch (err) {
    console.error('\nSeed failed:', err);
    console.error('\nMake sure:');
    console.error('  1. sam deploy has completed');
    console.error('  2. AWS CLI is configured (aws configure)');
    console.error('  3. PRODUCTS_TABLE env var is set correctly');
    process.exit(1);
  }
}

main();
