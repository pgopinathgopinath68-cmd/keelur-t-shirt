CREATE DATABASE tshirtshop123;
USE tshirtshop123;
CREATE TABLE orders (
   id INT AUTO_INCREMENT PRIMARY KEY,
  idname VARCHAR(100) NOT NULL,     -- Identification Name
  size INT NOT NULL,                -- T-Shirt Size
  sleeve VARCHAR(50) NOT NULL,      -- Sleeve Type
  pocket VARCHAR(50) NOT NULL,      -- Pocket Option
  detailtype VARCHAR(50) NOT NULL,  -- Detail Type
  tshirtname VARCHAR(100),          -- Optional Name field
  tshirtnumber INT,                 -- Optional Number field
  tshirtsamy VARCHAR(100)           -- Optional Samy field
);
DESCRIBE orders;
SELECT * FROM orders;
USE tshirtshop123;

SELECT * FROM orders;
DESCRIBE orders;
SELECT * FROM orders;