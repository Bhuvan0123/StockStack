# 🏬 StockStack - Full-Stack Inventory Management System


## 🧠 Overview

**StockStack** is a full-stack inventory management system for grocery stores, built using **React.js**, **Spring Boot**, and **MySQL**.
Store owners can manage their products and vendors, and see their orders in a table or a chart.

## 🚀 Features

* **Products:** Add, view, edit, and delete products, with price and stock quantity.
* **Vendors:** Add, view, and delete vendors, and assign each product to a vendor.
* **Orders:** View orders in a table, or see order totals by date in a chart.
* **REST API:** The React frontend talks to the Spring Boot backend through REST endpoints.

## 🛠️ Technologies Used

* **Frontend:** React.js, Chart.js, HTML, CSS, JavaScript
* **Backend:** Spring Boot, Java
* **Database:** MySQL

## ⚙️ Installation & Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Bhuvan0123/StockStack.git
   cd StockStack
   ```

2. Backend setup:

   * Open the `stockstackbackend` folder in your IDE (IntelliJ/Eclipse).
   * Create a MySQL database named `stockstack`.
   * Copy `.env.example` to `.env` and fill in your MySQL username and password.
   * Run the Spring Boot application. It creates the tables and starts on port 8080.
   * On a new database, add one starter row, because every vendor is linked to user 1:

     ```sql
     INSERT INTO users (id, username, password) VALUES (1, 'demo', 'demo');
     ```

3. Frontend setup:

   ```bash
   cd frontend
   npm install
   npm start
   ```

4. Open `http://localhost:3000/home` in your browser.

## 🖥️ Usage

* Add a vendor.
* Add products and choose a vendor for each one.
* Edit or delete products from the home page.
* Open the Orders page to see the table and chart.

## 📁 Project Structure

```
StockStack/
│
├── stockstackbackend/     # Spring Boot backend application
├── frontend/              # React.js frontend application
├── .env.example           # Database settings to copy into .env
└── README.md              # Project documentation
```

## 🌟 Future Enhancements

* Let users **place orders** and update their status from the app.
* Integrate **barcode scanning** for faster product management.
* Add **analytics dashboard** for sales trends and insights.
* Implement **cloud deployment** for remote access.

## 👤 Author

**Bhuvan Chandra P**
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge\&logo=linkedin\&logoColor=white)](https://www.linkedin.com/in/bhuvanchandrap/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge\&logo=github\&logoColor=white)](https://github.com/Bhuvan0123)

---

> 💡 *StockStack simplifies inventory management, helping grocery stores operate efficiently with modern tech.*
