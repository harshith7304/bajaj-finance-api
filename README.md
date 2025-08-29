# Bajaj Finance REST API

A REST API built with Node.js and Express that processes arrays and returns categorized data.

## Features

- Processes input arrays and categorizes elements into:
  - Even numbers
  - Odd numbers
  - Alphabets (converted to uppercase)
  - Special characters
- Calculates sum of all numbers
- Creates concatenated string from alphabets in reverse order with alternating caps

## API Endpoints

### POST /bfhl
Processes an array and returns categorized data.

**Request Body:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "harsh_sharma_29082003",
  "email": "harsh.sharma@example.com",
  "roll_number": "21BCE1234",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /bfhl
Returns operation code for testing.

### GET /health
Health check endpoint.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Testing

The server runs on port 3000 by default. You can test the API using:

- Postman
- curl
- Any HTTP client

Example curl command:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a","1","334","4","R","$"]}'
```

## Environment Variables

- `PORT`: Server port (default: 3000)
