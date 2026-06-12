const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
const watchlist = [];

const PORT = 5555;
const User = require('./models/User');
const mongoose = require('mongoose');
const Watchlist = require('./models/Watchlist');

app.get('/movies', async (req, res) => {
    try {
        const response = await fetch('https://fooapi.com/api/movies');
        const movies = await response.json();

        res.json(movies);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Failed to fetch movies'
        });
    }
});

app.get('/movies/:id', async (req, res) => {
    const { id } = req.params;

    const response = await fetch(
        `https://fooapi.com/api/movies/${id}`
    );

    const movie = await response.json();

    res.json(movie);
});
app.get('/watchlist/:userId', async (req, res) => {

  const movies = await Watchlist.find({
    userId: req.params.userId
  });

  res.json(movies);
});
app.post('/watchlist', async (req, res) => {
    try {
        const movie = new Watchlist(req.body);

        await movie.save();

        res.status(201).json({
            message: 'Movie added to watchlist',
            movie
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error saving movie',
            error
        });
    }
});
mongoose.connect('mongodb://127.0.0.1:27017/moviesdb')
  .then(() => {
    console.log('MongoDB Connected');
  })
  .catch((err) => {
    console.log(err);
  });
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
app.delete('/watchlist/:id', async (req, res) => {
  await Watchlist.findByIdAndDelete(req.params.id);

  res.json({ message: 'Removed' });
});
app.post('/signup', async (req, res) => {
    try {
        const user = new User(req.body);

        await user.save();

        res.status(201).json({
            message: 'User registered successfully'
        });

    } catch (error) {

        res.status(500).json({
            message: 'Error registering user'
        });

    }
});


app.post('/signup', async (req, res) => {
    try {

        const user = new User(req.body);

        await user.save();

        res.status(201).json({
            message: 'User registered successfully'
        });

    } catch (error) {

        res.status(500).json({
            message: 'Signup failed'
        });

    }
});
app.post('/signin', async (req, res) => {
    try {

        console.log('Signin body:', req.body);

        const { email, password } = req.body;

        const user = await User.findOne({
            email,
            password
        });

        console.log('Found user:', user);

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        res.json({
            message: 'Login successful',
            userId: user._id,
            username: user.username,
            email: user.email
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: 'Login failed'
        });
    }
});
