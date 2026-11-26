# Mini Twitter REST API

A simple RESTful API built using **Node.js** and **Express.js** that simulates basic Twitter functionality. It allows users to create, retrieve, update, and delete posts, as well as add and retrieve comments.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON

## Features

- Create new posts.
- Retrieve all posts.
- Update existing posts.
- Delete posts.
- Add comments to specific posts.
- Retrieve comments associated with a post.
- Handle requests and responses using Express.js.
- Return appropriate HTTP status codes for successful operations and errors.

## Project Structure

```text
mini-twitter-rest-api/
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Tasneem-Mohamed137/mini-twitter-rest-api.git
```

### 2. Navigate to the Project Directory

```bash
cd mini-twitter-rest-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
node server.js
```

The server will run at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/posts` | Create a new post |
| GET | `/posts` | Retrieve all posts |
| PUT | `/posts/:id` | Update a specific post |
| DELETE | `/posts/:id` | Delete a specific post |
| POST | `/posts/:id/comments` | Add a comment to a post |
| GET | `/posts/:id/comments` | Retrieve comments of a post |

## Example Requests

### Create a Post

**POST** `/posts`

Request Body:

```json
{
  "title": "My First Post",
  "content": "Hello from Mini Twitter!"
}
```

### Update a Post

**PUT** `/posts/1`

Request Body:

```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

### Add a Comment

**POST** `/posts/1/comments`

Request Body:

```json
{
  "text": "Great post!"
}
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | OK – Request completed successfully |
| 201 | Created – Resource created successfully |
| 404 | Not Found – Requested post does not exist |

## Data Storage

This project currently uses JavaScript arrays for in-memory data storage.

- Posts are stored in a `posts` array.
- Each post has a unique ID and its own comments array.
- Comments are associated with their respective posts.

**Note:** Data is not persisted. All posts and comments are lost when the server restarts.

## Testing

API endpoints can be tested using **Postman** by sending HTTP requests with JSON request bodies where required.

---

**Author:** Tasneem Mohamed

**GitHub:** [Tasneem-Mohamed137](https://github.com/Tasneem-Mohamed137)
