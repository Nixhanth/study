import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

let products = {};
let currentId = 1;

app.get('/product/:id', async (req, res) => {
  const id = req.params.id;
  const product = products[id];
  res.json(product ? { id, ...product } : { message: 'Product not found' });
});

app.post('/product', async (req, res) => {
  const { name, price } = req.body;
  const id = currentId++;
  products[id] = { name, price };
  res.json({ id, name, price });
});

app.put('/product/:id', async (req, res) => {
  const id = req.params.id;
  const { name } = req.body;
  if (products[id]) {
    products[id].name = name;
    res.json({ id, ...products[id] });
  } else {
    res.json({ message: 'Product not found' });
  }
});

app.delete('/product/:id', async (req, res) => {
  const id = req.params.id;
  if (products[id]) {
    delete products[id];
    res.json({ message: `Product ${id} deleted` });
  } else {
    res.json({ message: 'Product not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
