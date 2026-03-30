create database lesson6;

-- create table users(
-- id serial primary key,
-- name varchar(50) not null,
-- email varchar(50) not null,
-- age varchar(50) not null,
-- createdAt timestamp default now(),
-- updatedAt timestamp default now()
-- );

CREATE TABLE boards (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    board_id INTEGER REFERENCES boards(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT NOW()
);