# TechCart — JMeter Testing Guide

## Overview

This guide covers three teaching phases for JMeter + TechCart:

1. **API Testing** — test the REST API directly
2. **UI Recording** — record browser traffic through JMeter proxy
3. **AWS Monitoring** — analyze CloudWatch metrics during load tests

---

## Phase 1 — API Testing

### JMeter Test Plan Structure

```
Test Plan: TechCart Performance Tests
├── Thread Group: Browse & Search (80% load)
│   ├── HTTP Header Manager (Content-Type: application/json)
│   ├── HTTP Request Defaults (Server: your-api-id.execute-api.us-east-1.amazonaws.com)
│   ├── CSV Data Set Config (userId: user-001 to user-100)
│   ├── HTTP Sampler: GET /products
│   ├── HTTP Sampler: GET /products/prod-001
│   ├── HTTP Sampler: GET /search?q=headphones
│   ├── Response Assertion: Status 200
│   └── JSON Extractor (optional: lastEvaluatedKey for pagination)
│
├── Thread Group: Cart Operations (15% load)
│   ├── CSV Data Set Config (userId, productId)
│   ├── HTTP Sampler: GET /cart/${USER_ID}
│   ├── HTTP Sampler: POST /cart/${USER_ID}/items
│   └── Response Assertion: Status 200
│
└── Thread Group: Order Flow (5% load)
    ├── HTTP Sampler: POST /cart/${USER_ID}/items  (add item first)
    ├── HTTP Sampler: POST /orders                  (place order)
    ├── JSON Extractor: $.orderId → variable ORDER_ID
    ├── HTTP Sampler: GET /orders/${USER_ID}        (verify history)
    └── Response Assertion: contains ${ORDER_ID}
```

---

## Field Classification for JMeter

### Static Fields (hard-code or pre-define)

| Field | Example Value | Usage |
|-------|--------------|-------|
| `productId` | `prod-001` to `prod-020` | HTTP path params, request body |
| `category` | `headphones`, `keyboards`, `mice`, `monitors`, `webcams`, `speakers`, `chargers`, `accessories` | Query string param |
| `status` | `CONFIRMED` | Response assertion |
| `featured` | `true` / `false` | Query param for featured filter |

### Parameterized Fields (CSV Data Set Config)

| Field | File: `userids.csv` | JMeter Variable |
|-------|--------------------|-----------------|
| `userId` | `user-001` to `user-100` | `${USER_ID}` |

```
# userids.csv
user-001
user-002
user-003
...
user-100
```

### Dynamic Fields — CORRELATION REQUIRED

| Field | Source Endpoint | Extractor Type | JMeter Variable |
|-------|----------------|----------------|-----------------|
| `orderId` | `POST /orders` response | JSON Extractor | `${ORDER_ID}` |
| `lastEvaluatedKey` | `GET /products` response | JSON Extractor | `${LAST_KEY}` |
| `updatedAt` | `POST /cart/{userId}/items` | (use for timing assertion only) | — |
| `createdAt` | `POST /orders` | (use for timing assertion only) | — |
| `estimatedDelivery` | `POST /orders` | (use for date format assertion) | — |

---

## Correlation Examples

### Example 1: orderId Correlation (Core Lesson)

**Step 1 — Place order, extract orderId:**
```
HTTP Sampler: POST /orders
Body: {"userId": "${USER_ID}"}

JSON Extractor:
  Names of created variables: ORDER_ID
  JSON Path Expressions:      $.orderId
  Match No.:                  1
  Default Value:              ORDER_ID_NOT_FOUND
```

**Step 2 — Use ORDER_ID in assertion:**
```
HTTP Sampler: GET /orders/${USER_ID}

Response Assertion:
  Field to Test: Response Body
  Pattern:       ${ORDER_ID}
  Test Pattern:  Contains
```

**Teaching point:** Without correlation, `${ORDER_ID}` would be a literal string and the assertion would always fail.

---

### Example 2: Pagination Correlation (Advanced)

```
HTTP Sampler: GET /products
JSON Extractor:
  Names: LAST_KEY
  JSON Path: $.lastEvaluatedKey
  Default: END_OF_RESULTS

If Controller: "${LAST_KEY}" != "END_OF_RESULTS"
  HTTP Sampler: GET /products?lastKey=${LAST_KEY}
```

---

## Assertions to Teach

### Response Code Assertions
```
GET /products          → 200
GET /products/prod-001 → 200
GET /products/prod-999 → 404
POST /orders (empty cart) → 400
POST /cart (invalid qty)  → 400
```

### JSON Field Assertions
```
GET /products:      $.count > 0
GET /products/{id}: $.productId == "prod-001"
GET /products/{id}: $.price (is a number)
POST /orders:       $.status == "CONFIRMED"
POST /orders:       $.orderId starts with "ord-"
GET /cart/{userId}: $.total >= 0
```

### Response Time Assertions (SLA targets)
```
GET /products:         < 500ms (P95)
GET /products/{id}:    < 200ms (P95)
GET /search:           < 800ms (P95)
POST /cart/{userId}:   < 500ms (P95)
POST /orders:          < 1000ms (P95)
```

---

## Test Scenarios for Each Test Type

### Baseline Test
- **Goal:** Establish normal performance at low load
- **Config:** 1-5 users, 5-minute duration
- **Endpoints:** `GET /products`, `GET /products/prod-001`
- **Expected:** P95 < 300ms, 0% error rate

### Load Test (Realistic Traffic)
- **Goal:** Simulate real browsing traffic
- **Config:** 50 concurrent users, 30-minute ramp-up
- **Thread groups:**
  - Browse: `GET /products`, `GET /products/{id}` — weight 50%
  - Search: `GET /search?q=...` — weight 30%
  - Cart:   `POST /cart/{userId}/items` — weight 15%
  - Orders: `POST /orders` — weight 5%

### Spike Test
- **Goal:** Detect how app handles sudden traffic surges
- **Config:** Jump from 5 → 100 → 5 users, each phase 2 minutes
- **Endpoint:** `GET /products`
- **Watch:** Lambda cold starts in CloudWatch, API Gateway Latency spike

### Stress Test
- **Goal:** Find the breaking point
- **Config:** Ramp from 10 → 500 users over 20 minutes
- **All endpoints:** Realistic mix
- **Watch:** Lambda Throttles, DynamoDB ThrottledRequests, 5XX rate

### Soak Test
- **Goal:** Find memory leaks, capacity drift
- **Config:** 30 users, 60-minute steady load
- **Endpoints:** Browse + Search
- **Watch:** Lambda Duration trend (should stay flat), error rate over time

---

## Phase 2 — UI Recording Setup

### Configure JMeter Proxy

1. In JMeter, add: `Test Plan → Non-Test Elements → HTTP(S) Test Script Recorder`
2. Set Port: `8888`
3. Set Target Controller: `Test Plan > Thread Group`
4. Click **Start** on the recorder

### Configure Browser Proxy

**Chrome** (manual):
1. Settings → System → Open your computer's proxy settings
2. Manual proxy: `localhost:8888`

**Firefox**:
1. Settings → General → Network Settings → Manual proxy
2. HTTP Proxy: `localhost`, Port: `8888`
3. Check "Also use this proxy for HTTPS"

### Install JMeter SSL Certificate (for HTTPS)
1. Export: `bin/ApacheJMeterTemporaryRootCA.crt` from JMeter
2. Import into browser's trusted certificates
3. CloudFront uses HTTPS — certificate must be trusted

### Recording User Journey
Navigate through these flows in order for a complete recording:

```
1. Home page          → loads GET /products (featured)
2. Click Products     → loads GET /products
3. Click Headphones   → loads GET /products?category=headphones
4. Click a product    → loads GET /products/prod-001
5. Click Add to Cart  → fires POST /cart/user-001/items
6. Click Cart icon    → loads GET /cart/user-001
7. Click Checkout     → fires POST /orders
8. View confirmation  → shows orderId
9. Click Order History → loads GET /orders/user-001
```

### Cleaning the Recorded Script
After recording, remove:
- Static asset requests: `.js`, `.css`, `.png`, `.ico`, `.woff2`
- CloudFront health checks
- Keep only: `/products`, `/search`, `/cart`, `/orders` requests

**URL Filter in Recorder (add before recording):**
```
Exclude patterns:
  .*\.(js|css|png|jpg|svg|ico|woff2|map)(\?.*)?$
  .*cloudfront\.net.*
```

---

## Phase 3 — AWS CloudWatch Monitoring

### CloudWatch Metrics to Watch Live

#### API Gateway (check during every test)
| Metric | Namespace | Dimension | Alert Threshold |
|--------|-----------|-----------|-----------------|
| `Latency` | AWS/ApiGateway | ApiName=TechCart-API | P95 > 1000ms |
| `4XXError` | AWS/ApiGateway | ApiName=TechCart-API | Rate > 1% |
| `5XXError` | AWS/ApiGateway | ApiName=TechCart-API | Any > 0 |
| `Count` | AWS/ApiGateway | ApiName=TechCart-API | Watch trend |

#### Lambda (per function)
| Metric | Namespace | Alert Threshold |
|--------|-----------|-----------------|
| `Duration` | AWS/Lambda | P95 > 500ms |
| `Throttles` | AWS/Lambda | Any > 0 |
| `Errors` | AWS/Lambda | Any > 0 |
| `ConcurrentExecutions` | AWS/Lambda | > 500 (default limit) |

#### DynamoDB
| Metric | Namespace | Alert Threshold |
|--------|-----------|-----------------|
| `ConsumedReadCapacityUnits` | AWS/DynamoDB | Watch trend |
| `ConsumedWriteCapacityUnits` | AWS/DynamoDB | Watch trend |
| `ThrottledRequests` | AWS/DynamoDB | Any > 0 = bottleneck |

#### CloudFront
| Metric | Namespace | Teaching Point |
|--------|-----------|----------------|
| `CacheHitRate` | AWS/CloudFront | Higher = fewer origin requests |
| `TotalErrorRate` | AWS/CloudFront | Should be < 1% |
| `BytesDownloaded` | AWS/CloudFront | Bandwidth cost indicator |

### CloudWatch Log Insights Query (Error Analysis)
```sql
fields @timestamp, level, service, userId, error
| filter level = "ERROR"
| sort @timestamp desc
| limit 50
```

### CloudWatch Log Insights Query (Latency Analysis)
```sql
fields @timestamp, service, durationMs, userId
| filter ispresent(durationMs)
| stats avg(durationMs), max(durationMs), pct(durationMs, 95) by service
| sort avg(durationMs) desc
```

---

## Common Bottlenecks to Demonstrate

| Scenario | How to Trigger | What to Show in CloudWatch |
|----------|---------------|---------------------------|
| Lambda cold start | First request after idle | `Duration` spike on first invocation |
| DDB throttling | High-concurrency writes to Orders | `ThrottledRequests` > 0 |
| Lambda concurrency limit | 1000+ concurrent users | `Throttles` counter rising |
| Search scan cost | `GET /search` under load | `ConsumedReadCapacityUnits` high vs GET by key |
| Cart enrichment latency | Multiple N+1 lookups in getCart | `Duration` higher than getProductById |
