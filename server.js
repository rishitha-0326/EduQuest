// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

// Initialize express app
const app = express();

// Use body-parser to handle form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// MongoDB connection setup
mongoose.connect('mongodb://localhost:27017/eduquest', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('Error connecting to MongoDB:', err));

// Create a Mongoose schema for the user
const userSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    email: String,
    phone_number: String,
    username: String,
    password: String,  // In a real app, use hashing for passwords
});

// Create a Mongoose model based on the schema
const User = mongoose.model('User', userSchema);

// Handle POST request for signup
app.post('/signup', (req, res) => {
    const { first_name, last_name, email, phone_number, username, password, confirm_password } = req.body;

    // Simple password match check
    if (password !== confirm_password) {
        return res.status(400).send('Passwords do not match');
    }

    // Create a new user instance
    const newUser = new User({
        first_name,
        last_name,
        email,
        phone_number,
        username,
        password
    });

    // Save the new user to the database
    newUser.save()
    .then(() => {
        res.send('Signup successful!');
    })
    .catch(err => {
        res.status(500).send('Error saving user: ' + err);
    });
});

// Set up the server to listen on port 3000
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
