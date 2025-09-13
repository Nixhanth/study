import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Express");
});

app.get("/about", (req, res) => {
    res.send("This is from About Page");
});

app.get("/user/:name", (req, res) => {
    res.send(`Hello ${req.params.name}`);
});

app.post("/submit", (req, res) => {
    const [name, age] = req.body;
    res.send(`Form submitted Name: ${name}, Age: ${age}`);
});

let users = [{id: 1, name: "John"},{id: 2, name: "Johnny"}];

app.put("/user/:id", (req, res) => {
    const [name] = req.body;
    user.name = name;
    res.send(`User with ID ${req.params.id} updated to ${name}`);
});

app.delete("/user/:id", (req, res) => {
    users = users.filter(user => user.id != req.params.id);
    res.send(`User with ID ${req.params.id} deleted`);
});

app.listen(4000, () => {
    console.log("Server running on port http://localhost:4000");
});