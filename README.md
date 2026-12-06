# Student REST API (Node.js + Express + MongoDB)

CRUD API for student records. Built with Express, Mongoose, MongoDB.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and set `MONGODB_URI` (local MongoDB or MongoDB Atlas)
3. `npm start`  -> http://localhost:5000

## Endpoints
| Method | URL | Description |
|---|---|---|
| POST | /api/students | Create a student |
| GET | /api/students | List students (`?course=&page=&limit=`) |
| GET | /api/students/:id | Get one student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Test with Postman
Import `Student_API.postman_collection.json`, set the `baseUrl` variable (local or deployed URL), run the requests in order (or use the Collection Runner).

## Deploy (Render + MongoDB Atlas)
1. Create a free cluster on MongoDB Atlas, add a database user, allow network access `0.0.0.0/0`, copy the connection string.
2. Push this folder to a GitHub repository (do not commit `.env`).
3. On render.com: New > Web Service > connect the repo. Build command `npm install`, start command `npm start`.
4. Add environment variable `MONGODB_URI` (Atlas string). Deploy, then set Postman `baseUrl` to the Render URL.
