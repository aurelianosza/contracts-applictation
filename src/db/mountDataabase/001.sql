CREATE TABLE contacts (
	id BIGINT UNSIGNED auto_increment NOT NULL,
	name varchar(256) NOT NULL,
	contact varchar(16) NOT NULL,
	email_address varchar(128) NOT NULL,
	picture_url varchar(256) NOT NULL,
	CONSTRAINT contacts_PK PRIMARY KEY (id)
)
ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_general_ci;
