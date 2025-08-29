# BFHL API - VIT Full Stack Question Paper

A REST API built according to VIT Full Stack Question Paper requirements.

## Features

- POST `/bfhl` endpoint that processes arrays and returns categorized data
- Separates numbers into odd/even arrays
- Extracts alphabets and converts to uppercase
- Identifies special characters
- Calculates sum of all numbers
- Creates concatenated string with alternating caps in reverse order

## Tech Stack

- Node.js
- Express.js
- CORS enabled

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### POST /bfhl
Processes input array and returns categorized data.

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
  "user_id": "vikas_mishra_29082001",
  "email": "vikas.mishra@vit.ac.in",
  "roll_number": "21BCE0001",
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

## Deployment

This API can be deployed on:
- Vercel
- Railway
- Render
- Heroku
- Any Node.js hosting provider

## User Details

Update the `USER_DETAILS` object in `server.js` with your actual information:
- Replace `user_id` with your name and date of birth
- Replace `email` with your actual email
- Replace `roll_number` with your actual roll number

## Testing

You can test the API using curl, Postman, or any HTTP client:

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a","1","334","4","R", "$"]}'
```
