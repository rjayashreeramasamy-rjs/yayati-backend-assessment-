const express = require('express');
const router = express.Router();
const githubController = require('../controllers/githubController')
router.get('/issues', githubController.getIssues);


router.get('/top-issues', githubController.getTopIssues);


router.get('/top-author', githubController.getTopAuthor);


router.get('/top-repo', githubController.getTopRepo);

module.exports = router;
