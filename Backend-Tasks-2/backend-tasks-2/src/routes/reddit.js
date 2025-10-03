const express = require('express');
const router = express.Router();
const redditController = require('../controllers/redditController');


router.get('/posts', redditController.getPosts);


router.get('/top-posts', redditController.getTopPosts);


router.get('/top-author', redditController.getTopAuthor);

module.exports = router;
