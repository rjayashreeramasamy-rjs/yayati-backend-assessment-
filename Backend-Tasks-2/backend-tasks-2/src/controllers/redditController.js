const redditService = require('../services/redditService');
const logger = require('../utils/logger');

exports.getPosts = async (req, res) => {
  try {
    const { subreddit } = req.query;
    if (!subreddit) {
      return res.status(400).json({ error: "subreddit query param is required" });
    }
    const posts = await redditService.fetchPosts(subreddit);
    res.json(posts);
  } catch (err) {
    logger?.error(err.message);
    res.status(500).json({ error: "Failed to fetch Reddit posts" });
  }
};

exports.getTopPosts = async (req, res) => {
  try {
    const posts = await redditService.fetchTopPosts();
    res.json(posts);
  } catch (err) {
    logger?.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.getTopAuthor = async (req, res) => {
  try {
    const author = await redditService.fetchTopAuthor();
    res.json(author);
  } catch (err) {
    logger?.error(err.message);
    res.status(500).json({ error: err.message });
  }
};
