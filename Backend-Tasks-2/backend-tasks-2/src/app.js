require('dotenv').config();
const express = require('express');
const cors = require('cors');

const githubRouter = require('./routes/github');
const redditRouter = require('./routes/reddit');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/github', githubRouter);
app.use('/api/reddit', redditRouter); 

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend Aggregator running on port ${PORT}`));
