import mongoose from "mongoose";
import express from "express";

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/productdb')
    .then(() => console.log("MongoDB connected"))
    .catch((e) => console.log(e));

const productSchema = new mongoose.Schema({
    name : String,
    price : Number
});

const Product = mongoose.model('Product' , productSchema);

app.post('/product', async (req , res) => {
    const {name , price} = req.body;
    const product = new Product({name , price});
    await product.save();
    res.send('Product saved...!');
});

app.get('/products' , async (req , res) => {
    const products = await Product.find();
    res.json(products);
});

app.listen(3000 , () => console.log("Server is running in the port http://localhost:3000"));
