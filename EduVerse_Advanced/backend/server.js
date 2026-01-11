const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Sample Courses Data (Database ki jagah abhi yahi rakhte hain)
const courses = [
  { id: 1, title: "Full Stack MERN", rating: 4.8, reviews: ["Best course!", "Very deep"] },
  { id: 2, title: "React Native Mobile", rating: 4.5, reviews: ["Good for apps"] },
  { id: 3, title: "Node.js Advanced", rating: 4.7, reviews: ["Backend is fun"] },
  { id: 4, title: "Database Management", rating: 4.2, reviews: ["SQL/NoSQL covered"] }
];

// Routes
app.get('/api/courses', (req, res) => {
  res.json(courses);
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  // Simple check for demo
  if(email && password) {
    res.json({ success: true, message: "Logged In!" });
  } else {
    res.status(400).json({ success: false });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));