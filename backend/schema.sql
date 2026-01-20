CREATE DATABASE IF NOT EXISTS codegym_products;
USE codegym_products;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(15, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, description, price) VALUES 
('Phone 12', 'Iphone 12 mới 100%', 19000000),
('Phone 11', 'Iphone 11 mới 99%', 15000000),
('Samsung note 9', 'Điện thoại mới nhất của samsung', 18000000);
