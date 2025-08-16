ALTER TABLE contacts MODIFY COLUMN email_address varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci unique NOT NULL;
