# Week 3 CRUD Todo API

Express REST API for managing todos, forked from `skenpo2/week3-crud-todo-api`.

## Setup

npm install
node app.js

Server runs on `http://localhost:3002` (or `process.env.PORT`).

## Endpoints

- `GET /todos` — List all todos (`200`)
- `GET /todos/active` — List incomplete todos (`200`)
- `GET /todos/completed` — List completed todos (`200`)
- `GET /todos/:id` — Get a single todo by ID (`200` or `404`)
- `POST /todos` — Create a todo; requires a non-empty `task` string (`201` or `400`)
- `PATCH /todos/:id` — Partially update `task` and/or `completed` with validation (`200`, `400`, or `404`)
- `DELETE /todos/:id` — Remove a todo (`204` or `404`)

## Repository

https://github.com/Abraham-78/week3-crud-todo-api
