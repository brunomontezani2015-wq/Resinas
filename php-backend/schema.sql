-- schema.sql
-- Tabela para armazenar os usuários e controlar o acesso vitalício e limite diário

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    purchase_date DATETIME NOT NULL,
    access_status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
