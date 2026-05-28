"use strict";

class Product {
  static count = 0;

  constructor(name, price) {
    this.name = name;
    this.price = price;
    Product.count++;
  }

  describe() {
    return `${this.name} costs $${this.price}`;
  }

  get price() {
    return this._price;
  }

  set price(newPrice) {
    if (newPrice < 0) {
      this._price = 0;
    } else {
      this._price = newPrice;
    }
  }

  static printCount() {
    return `Total products created: ${Product.count}`;
  }
}

class Book extends Product {
  constructor(name, price, author) {
    super(name, price);
    this.author = author;
  }

  describe() {
    return `${this.name} by ${this.author} costs $${this.price}`;
  }

  getAuthor() {
    return this.author;
  }
}

// Create Product instances
const prod1 = new Product("Laptop", 1200);
const prod2 = new Product("Phone", 800);

// Create Book instance
const book1 = new Book("1984", 15, "George Orwell");

// Call describe() on Product instances
console.log(prod1.describe());
// Laptop costs $1200

console.log(prod2.describe());
// Phone costs $800

// Call describe() on Book instance
console.log(book1.describe());
// 1984 by George Orwell costs $15

// Use the inherited price getter
console.log(book1.price);
// 15

// Change the Book price using the inherited setter
book1.price = 20;

console.log(book1.price);
// 20

console.log(book1.describe());
// 1984 by George Orwell costs $20

// Try setting a negative price
book1.price = -50;

console.log(book1.price);
// 0

console.log(book1.describe());
// 1984 by George Orwell costs $0

// Demonstrate a Book-specific method
console.log(book1.getAuthor());
// George Orwell

// Static count from Product
console.log(Product.count);
// 3

console.log(Product.printCount());
// Total products created: 3

// Static count accessed through Book subclass
console.log(Book.count);
// 3

console.log(Book.printCount());
// Total products created: 3