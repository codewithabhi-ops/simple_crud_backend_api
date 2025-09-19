
const express = require('express')
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const app = express()


app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.get('/', (req, res) => {
  res.send('Hello World from node api of abhishek  ---   feature two added + one more feature gets added' )
});


app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// GET one product by ID
app.get('/api/product/:id', async (req, res) => {
  try {
    const { id } = req.params;   // extract the :id from URL
    const product = await Product.findById(id);  // find document by _id

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);  // return the single product
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// UPDATE a product by ID
app.put('/api/product/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,         // return the updated document
      runValidators: true // ensure validation rules from schema are applied
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// DELETE a product by ID
app.delete('/api/product/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
});



app.post('/api/products', async (req, res) => {
  try{
     const product = await Product.create(req.body);
     res.status(200).json(product);
  } 
  catch (error) {
    res.status(500).json({message: error.message});

  } 

});


mongoose.connect("mongodb+srv://abhishekcodeops_db_user:5di5gwL26BscrCWY@cluster0.gdi6hvp.mongodb.net/node-api?retryWrites=true&w=majority&appName=Cluster0")
   .then(() => {
    console.log("connected to mongodb!");

    
    app.listen(3000, ()=> {
    console.log("server is running on port 3000");
    });
   })
    
    .catch(() => {
      console.log("coudn't connect with mongodb!")
    });

