CREATE
EXTENSION IF NOT EXISTS vector;

CREATE TABLE users
(
    id             BIGSERIAL PRIMARY KEY,
    name           VARCHAR(255)        NOT NULL,
    surname        VARCHAR(255)        NOT NULL,
    gender         VARCHAR(50),
    age            INT,
    mail           VARCHAR(255) UNIQUE NOT NULL,
    face_embedding VECTOR(128)
);
