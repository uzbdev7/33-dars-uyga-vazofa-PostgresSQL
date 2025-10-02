CREATE TABLE comments(
    id SERIAL PRIMARY KEY,
    content TEXT,
    post_id INTEGER REFERENCES posts,
    user_id INTEGER REFERENCES users(id),
    created_ad TIMESTAMP
)

CREATE TABLE posts(
    id SERIAL PRIMARY KEY,
    title VARCHAR(50),
    content TEXT,
    slug VARCHAR(50),
    user_id INTEGER REFERENCES users(id)
)

CREATE TABLE users(
    id SERIAL  PRIMARY KEY,
    firs_name VARCHAR(50),
    email VARCHAR(50),
    last_name VARCHAR(50),
    password VARCHAR(50),
    phone_number VARCHAR(50),
    address VARCHAR(50)
)

