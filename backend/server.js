const express = require('express');
const mongoose = require('mongoose');

const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());
const flagRoutes = require('./routes/flagRoutes');
app.use('/flags', flagRoutes);
app.get('/test', (req, res) => {
  res.json({ message: "Backend engine is running!" });
});

// We are pasting your exact link here directly as a single line of text
const dbURI = "mongodb://127.0.0.1:27017/featureflags";

console.log("Attempting to connect to MongoDB Atlas directly...");

mongoose.connect(dbURI)
  .then(() => {
    console.log("Awesome! Connected to MongoDB successfully!");
    
    const PORT = 5000;
    app.listen(PORT, () => {
      console.log("Server is listening on port 5000");
    });
  })
  .catch((error) => {
    console.log("Oh no! Database connection failed:");
    console.error(error);
  });