const axios = require('axios');


const GITHUB_TOKEN = process.env.GITHUB_TOKEN;


const githubRequest = async (url) => {
  const res = await axios.get(url, {
    headers: GITHUB_TOKEN ? { Authorization: `token ${GITHUB_TOKEN}` } : {}
  });
  return res.data;
};


exports.fetchIssues = async (owner, repo) => {
  const url = `https://api.github.com/repos/${owner}/${repo}/issues`;
  const issues = await githubRequest(url);
  return issues.map(issue => ({
    id: issue.id,
    title: issue.title,
    comments: issue.comments,
    author: issue.user.login,
    state: issue.state
  }));
};


exports.fetchTopIssues = async () => {
  
  const issues = await githubRequest(`https://api.github.com/repos/facebook/react/issues?per_page=100`);
  
  const topIssues = issues.sort((a, b) => b.comments - a.comments).slice(0, 5);
  return topIssues.map(i => ({ id: i.id, title: i.title, comments: i.comments, author: i.user.login }));
};

exports.fetchTopAuthor = async () => {
  const issues = await githubRequest(`https://api.github.com/repos/facebook/react/issues?per_page=100`);
  const authorCount = {};
  issues.forEach(issue => {
    const author = issue.user.login;
    authorCount[author] = (authorCount[author] || 0) + 1;
  });
  const topAuthor = Object.keys(authorCount).reduce((a, b) => authorCount[a] > authorCount[b] ? a : b);
  return { author: topAuthor, issueCount: authorCount[topAuthor] };
};

exports.fetchTopRepo = async () => {
  
  const repos = ['facebook/react', 'vuejs/vue', 'angular/angular'];
  let topRepo = null;
  let maxOpenIssues = 0;

  for (const repo of repos) {
    const data = await githubRequest(`https://api.github.com/repos/${repo}`);
    if (data.open_issues_count > maxOpenIssues) {
      maxOpenIssues = data.open_issues_count;
      topRepo = repo;
    }
  }

  return { repo: topRepo, openIssues: maxOpenIssues };
};
