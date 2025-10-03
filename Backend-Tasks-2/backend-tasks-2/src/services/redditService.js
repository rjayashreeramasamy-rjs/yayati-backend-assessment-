const axios = require('axios');


const SUBREDDIT = 'javascript';

exports.fetchPosts = async (subreddit) => {
  const url = `https://www.reddit.com/r/${subreddit}/hot.json?limit=10`;
  const { data } = await axios.get(url);
  return data.data.children.map(p => ({
    id: p.data.id,
    title: p.data.title,
    url: `https://reddit.com${p.data.permalink}`,
    upvotes: p.data.ups,
    author: p.data.author
  }));
};


exports.fetchTopPosts = async () => {
  const posts = await exports.fetchPosts(SUBREDDIT);
  return posts.sort((a, b) => b.upvotes - a.upvotes).slice(0, 5);
};


exports.fetchTopAuthor = async () => {
  const posts = await exports.fetchPosts(SUBREDDIT);
  const authorMap = {};
  posts.forEach(p => {
    authorMap[p.author] = (authorMap[p.author] || 0) + p.upvotes;
  });
  const topAuthor = Object.keys(authorMap).reduce((a, b) => authorMap[a] > authorMap[b] ? a : b);
  return { author: topAuthor, totalUpvotes: authorMap[topAuthor] };
};
