const express = require('express')
const mysql = require('mysql2')
const app = express()
const port = 3000

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'assignment6'
})

db.connect(err => {
  if (err) {
    console.error('Error connecting to the database: 🤦‍♂️', err)
    return
  }
  console.log('Connected to the MySQL database.❤️ ')
})

// add product 
const sql = `
INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
VALUES (?, ?, ?, ?)
`;

db.query(sql, ['Laptop', 15000, 5, 1], (err, result) => {
  if (err) throw err;
  console.log('Product added');
});

// add supplier
const sql2 = `
INSERT INTO Suppliers (SupplierName, ContactNumber)
VALUES (?, ?)
`;

db.query(sql2, ['Tech Supplies Co.', '123-456-7890'], (err, result) => {
  if (err) throw err;
  console.log('Supplier added');
});



// show sales with product details
const sql3 = `
SELECT Sales.SaleID, Products.ProductName, Sales.QuantitySold, Sales.SaleDate
FROM Sales
JOIN Products ON Sales.ProductID = Products.ProductID
`;
db.query(sql3, (err, results) => {
  if (err) throw err;
  console.log('Sales with Product Details:');
  console.table(results);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port} 🚀`)
})
