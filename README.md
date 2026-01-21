# Express Product CRUD

A demonstration project showcasing CRUD functionality using Express.js and MongoDB. 
Built to demonstrate practical implementation of database operations and RESTful API principles.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS (Embedded JavaScript templating)
- Method-Override

## Features
- Create new products
- Read product details
- Update existing products
- Delete products
- Server-side validation
- Clean routing structure

## Installation
1. Clone the repository
2. Run `npm install`
3. Ensure MongoDB is running locally
4. Start the server with `node app.js`
5. Visit `http://localhost:8080/products`

## API Routes
- GET `/products` - View all products
- GET `/products/new` - Form to add new product
- POST `/products` - Create new product
- GET `/products/:id` - View specific product
- GET `/products/:id/edit` - Edit product form
- POST `/products/:id/edit` - Update product
- DELETE `/products/:id` - Delete product
