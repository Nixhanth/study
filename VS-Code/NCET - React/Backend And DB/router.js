import express from "express";

const app = express();

app.listen(3000, () => {
  console.log(`Server running at http://localhost:${3000}`);
});

app.get('/' , (req , res) => {
    res.send('Welcome to express Js and this is the Home page');
});

app.get('/submit' , (req , res) => {
    res.send('Data submitted successfully!');
});

app.use((req , res , next) => {
    console.log('Request Received');
    next();
});
