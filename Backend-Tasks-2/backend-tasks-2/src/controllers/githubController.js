const githubService = require('../services/githubService');
const logger = require('../utils/logger'); 


exports.getIssues = async (req, res) => {
  try {
    const { owner, repo } = req.query;
    if (!owner || !repo) {
      return res.status(400).json({ error: "owner and repo query params are required" });
    }
    const issues = await githubService.fetchIssues(owner, repo);
    res.json(issues);
  } catch (err) {
    logger?.error(err.message);
    res.status(500).json({ error: "Failed to fetch GitHub issues" });
  }
};


exports.getTopIssues = async (req, res) => {
  try {
    const issues = await githubService.fetchTopIssues();
    res.json(issues);
  } catch (err) {
    logger?.error(err.message);
    res.status(500).json({ error: err.message });
  }
};

exports.getTopAuthor = async (req, res) => {
  try {
    const author = await githubService.fetchTopAuthor();
    res.json(author);
  } catch (err) {
    logger?.error(err.message);
    res.status(500).json({ error: err.message });
  }
};


exports.getTopRepo = async (req, res) => {
  try {
    const repo = await githubService.fetchTopRepo();
    res.json(repo);
  } catch (err) {
    logger?.error(err.message);
    res.status(500).json({ error: err.message });
  }
};
