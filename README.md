# TechCart — AWS Serverless E-Commerce Demo

A purpose-built demo app for teaching **JMeter performance testing** and **AWS monitoring** across a full serverless stack.

## What It Is

A realistic electronics/gadgets store with a React frontend and AWS serverless backend — designed for:

- **JMeter API testing** — 7 clean REST endpoints with realistic payloads
- **JMeter UI recording** — SPA frontend triggers all API calls from the browser (100% proxy-visible)
- **AWS CloudWatch monitoring** — structured logging and metrics across 6 AWS layers

## AWS Architecture

```
Browser / JMeter
       │
  CloudFront (CDN)
       │
  ┌────┴────┐
  S3 (SPA)  API Gateway
            │
         Lambda (×7)
            │
         DynamoDB (×3 tables)
            │
         CloudWatch (logs + metrics)
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS |
| Backend | AWS SAM + Node.js 20 + TypeScript |
| API | Amazon API Gateway (REST) |
| Compute | AWS Lambda (7 functions) |
| Database | Amazon DynamoDB (3 tables + GSIs) |
| CDN | Amazon CloudFront + S3 |
| Monitoring | Amazon CloudWatch |

## Quick Start — Local Preview (No AWS Required)

```bash
cd frontend
npm install
npm run dev:mock
```

Open **http://localhost:3000** — full UI with 20 products, working cart and checkout.

## Deploy to AWS

### Prerequisites
- AWS CLI configured (`aws configure`)
- AWS SAM CLI installed
- Node.js 20+

### Backend

```bash
cd backend
npm install
sam build
sam deploy --guided
# Copy the ApiBaseUrl from outputs
PRODUCTS_TABLE=TechCart-Products npx ts-node seed/seed.ts
```

### Frontend

```bash
cd frontend
npm install
echo "VITE_API_BASE_URL=https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/prod" > .env.local
npm run build
aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete
aws cloudfront create-invalidation --distribution-id YOUR_CF_ID --paths "/*"
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/products` | List products (`?category=`, `?featured=true`) |
| GET | `/products/{productId}` | Product detail |
| GET | `/search` | Search (`?q=&category=&minPrice=&maxPrice=`) |
| GET | `/cart/{userId}` | View cart |
| POST | `/cart/{userId}/items` | Add/update item |
| POST | `/orders` | Place order — returns `orderId` |
| GET | `/orders/{userId}` | Order history |

## JMeter Teaching Path

1. **API Testing** — test endpoints directly against API Gateway
2. **UI Recording** — JMeter proxy on port 8888 → browse TechCart → capture all API calls
3. **AWS Monitoring** — run load tests, watch CloudWatch dashboards live

See [`backend/docs/jmeter-notes.md`](backend/docs/jmeter-notes.md) for the full guide.

## Project Structure

```
techcart/
├── backend/              # AWS SAM + Lambda functions
│   ├── template.yaml     # All AWS infrastructure
│   ├── src/handlers/     # 7 Lambda functions
│   ├── src/lib/          # Shared dynamo, logger, response
│   ├── seed/             # 20 sample products + seed script
│   └── docs/             # curl examples + JMeter notes
│
└── frontend/             # React SPA
    ├── src/api/          # API layer (+ mock mode)
    ├── src/components/   # NavBar, ProductCard, CartDrawer, etc.
    ├── src/pages/        # 8 pages
    └── src/hooks/        # useCart, useProducts, useOrders
```
