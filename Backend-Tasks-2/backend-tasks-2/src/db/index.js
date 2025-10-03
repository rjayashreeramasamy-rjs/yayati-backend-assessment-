const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize(process.env.DATABASE_URL, { dialect: 'postgres', logging: false });

const Issue = require('./models/Issue')(sequelize, DataTypes);
const RedditPost = require('./models/RedditPost')(sequelize, DataTypes);

async function connectAndSync() {
  await sequelize.authenticate();
  if (process.env.DB_SYNC === 'true') await sequelize.sync({ alter: true });
  console.log('Database connected');
}
module.exports = { sequelize, Issue, RedditPost, connectAndSync };
