#!/usr/bin/env bash
# ──────────────────────────────────────────────────────────────────────────────
# TechCart — curl test examples
# Replace BASE_URL with your deployed API Gateway URL from `sam deploy` outputs
# ──────────────────────────────────────────────────────────────────────────────

BASE_URL="https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/prod"

# ── PRODUCTS ──────────────────────────────────────────────────────────────────

# List all products (first page)
curl -s "$BASE_URL/products" | jq .

# List products filtered by category
curl -s "$BASE_URL/products?category=headphones" | jq .

# List featured products only
curl -s "$BASE_URL/products?featured=true" | jq .

# Get a single product by ID
curl -s "$BASE_URL/products/prod-001" | jq .

# Get a product that doesn't exist (expect 404)
curl -s "$BASE_URL/products/prod-999" | jq .

# ── SEARCH ────────────────────────────────────────────────────────────────────

# Keyword search
curl -s "$BASE_URL/search?q=noise+canceling" | jq .

# Category filter via search
curl -s "$BASE_URL/search?category=keyboards" | jq .

# Combined keyword + category + price range
curl -s "$BASE_URL/search?q=wireless&category=mice&minPrice=50&maxPrice=200" | jq .

# Price range only
curl -s "$BASE_URL/search?minPrice=100&maxPrice=300" | jq .

# ── CART ──────────────────────────────────────────────────────────────────────

# View empty cart
curl -s "$BASE_URL/cart/user-001" | jq .

# Add item to cart
curl -s -X POST "$BASE_URL/cart/user-001/items" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-001","quantity":1}' | jq .

# Add another item
curl -s -X POST "$BASE_URL/cart/user-001/items" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-006","quantity":2}' | jq .

# Update quantity of an existing item
curl -s -X POST "$BASE_URL/cart/user-001/items" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-001","quantity":3}' | jq .

# Remove item from cart (quantity = 0)
curl -s -X POST "$BASE_URL/cart/user-001/items" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-001","quantity":0}' | jq .

# View populated cart
curl -s "$BASE_URL/cart/user-001" | jq .

# ── ORDERS ────────────────────────────────────────────────────────────────────

# First add items to cart for user-002
curl -s -X POST "$BASE_URL/cart/user-002/items" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-004","quantity":1}' > /dev/null

curl -s -X POST "$BASE_URL/cart/user-002/items" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-006","quantity":1}' > /dev/null

# Place order — note the orderId in the response (CORRELATION CANDIDATE!)
ORDER_RESPONSE=$(curl -s -X POST "$BASE_URL/orders" \
  -H "Content-Type: application/json" \
  -d '{"userId":"user-002"}')

echo "$ORDER_RESPONSE" | jq .

# Extract orderId from response
ORDER_ID=$(echo "$ORDER_RESPONSE" | jq -r '.orderId')
echo "Order ID: $ORDER_ID"

# View order history for user
curl -s "$BASE_URL/orders/user-002" | jq .

# Verify cart was cleared after order
curl -s "$BASE_URL/cart/user-002" | jq .

# ── ERROR CASES (for JMeter assertion testing) ────────────────────────────────

# Place order with empty cart (expect 400)
curl -s -X POST "$BASE_URL/orders" \
  -H "Content-Type: application/json" \
  -d '{"userId":"user-empty"}' | jq .

# Add item with invalid quantity (expect 400)
curl -s -X POST "$BASE_URL/cart/user-001/items" \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod-001","quantity":-1}' | jq .

# Missing userId in order (expect 400)
curl -s -X POST "$BASE_URL/orders" \
  -H "Content-Type: application/json" \
  -d '{}' | jq .
