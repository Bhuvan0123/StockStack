# 🏬 StockStack - Full-Stack Inventory Management System


## 🧠 Overview

**StockStack** is a full-stack inventory management system for grocery stores, built using **React.js**, **Spring Boot**, and **MySQL**.
It allows store owners to efficiently manage products, vendors, orders, and sales while providing a user-friendly interface for quick operations.

## 🚀 Features

* **Product Management:** Add, update, view, and delete products.
* **Vendor Management:** Add, edit, and remove vendors, assign products to vendors.
* **Order Tracking:** Place orders with multiple products, update order status.
* **Sales Tracking:** Track product sales over time, visualize trends (Pro feature).
* **User-specific Data:** Each user has a personal list of products, orders, and vendors.

## 🛠️ Technologies Used

* **Frontend:** React.js, HTML, CSS, JavaScript
* **Backend:** Spring Boot, Java
* **Database:** MySQL
* **Deployment:** REST API integration between frontend and backend

## ⚙️ Installation & Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Bhuvan0123/StockStack.git
   cd StockStack
   ```

2. Backend setup:

   * Open the Spring Boot project in your IDE (IntelliJ/Eclipse).
   * Create a MySQL database named `stockstack`.
   * Copy `.env.example` to `.env` and fill in your MySQL username and password.
   * Run the Spring Boot application.

3. Frontend setup:

   ```bash
   cd frontend
   npm install
   npm start
   ```

4. Access the application at `http://localhost:3000` in your browser.

## 🖥️ Usage

* Login/Register as a user.
* Add products and assign vendors.
* Place orders and track them.
* View sales (if Pro access enabled).

## 📁 Project Structure

```
StockStack/
│
├── backend/               # Spring Boot backend application
├── frontend/              # React.js frontend application
├── database/              # MySQL scripts and schema
└── README.md              # Project documentation
```

## 🌟 Future Enhancements

* Add **role-based access control** for admin and staff.
* Integrate **barcode scanning** for faster product management.
* Add **analytics dashboard** for sales trends and insights.
* Implement **cloud deployment** for remote access.

## 👤 Author

**Bhuvan Chandra P**
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge\&logo=linkedin\&logoColor=white)](https://www.linkedin.com/in/bhuvanchandrap/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge\&logo=github\&logoColor=white)](https://github.com/Bhuvan0123)

---

> 💡 *StockStack simplifies inventory management, helping grocery stores operate efficiently with modern tech.*
