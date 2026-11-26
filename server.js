const express = require("express");

const app = express();

app.use(express.json());

// Store posts in an array
const posts = [];

let nextPostId = 1;
let nextCommentId = 1;


// 1. CREATE POST
// POST /posts

app.post("/posts", (req, res) => {
    const post = {
        id: nextPostId++,
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    posts.push(post);

    res.status(201).json(post);
});


// 2. READ ALL POSTS
// GET /posts

app.get("/posts", (req, res) => {
    res.json(posts);
});


// 3. UPDATE POST
// PUT /posts/:id

app.put("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    post.title = req.body.title ?? post.title;
    post.content = req.body.content ?? post.content;

    res.json(post);
});


// 4. DELETE POST
// DELETE /posts/:id

app.delete("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = posts.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    posts.splice(index, 1);

    res.status(200).json({
        message: "Post deleted successfully"
    });
});


// 5. ADD COMMENT TO A POST
// POST /posts/:id/comments

app.post("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const comment = {
        id: nextCommentId++,
        text: req.body.text
    };

    post.comments.push(comment);

    res.status(201).json(comment);
});


// 6. READ POST COMMENTS
// GET /posts/:id/comments

app.get("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post.comments);
});


// START SERVER

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});