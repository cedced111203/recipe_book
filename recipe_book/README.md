# Recipe Book Management System

## Project Description
The Recipe Book Management System is a responsive web application that allows users to add, view, search, edit, and delete recipes.

## Technologies Used
- HTML
- CSS
- JavaScript
- PHP
- MySQL / MariaDB
- XAMPP

## Features
- Add new recipes
- Display saved recipes
- Edit existing recipes
- Delete recipes
- Search recipes
- Filter recipes by category
- Store recipe data in MySQL
- Responsive design

## Installation Instructions
1. Install and open XAMPP.
2. Start Apache and MySQL.
3. Copy the `recipe_book` folder into `C:\xampp\htdocs`.
4. Open phpMyAdmin at `http://localhost/phpmyadmin/`.
5. Create a database named `recipe_book_db`.
6. Import `database/recipe_book_db.sql`.
7. Open `config/db.php` and check the database connection settings.
8. Visit `http://localhost/recipe_book/index.html`.

## Database
Database name: `recipe_book_db`

Table name: `recipes`

## Project Structure
- `index.html` – Website structure
- `style.css` – Website design
- `script.js` – Website functionality
- `config/db.php` – Database connection
- `api/` – PHP CRUD API files
- `database/` – SQL database backup
- `README.md` – Project documentation