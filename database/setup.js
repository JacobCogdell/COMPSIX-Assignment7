// setup.js
require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

// Determine environment
const env = process.env.NODE_ENV || 'development';

// Configuration
const config = {
  development: {
    dialect: 'sqlite',
    storage: './music_library.db',
    logging: console.log
  },
  production: {
    dialect: 'sqlite',
    storage: './prod_music_library.db',
    logging: false
  }
};

const dbConfig = config[env];

// Initialize Sequelize
const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  storage: dbConfig.storage,
  logging: dbConfig.logging
});

// Define Tracks model
const Track = sequelize.define('Track', {
  trackId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  songTitle: {
    type: DataTypes.STRING,
    allowNull: false
  },
  artistName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  albumName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  genre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER, // seconds
    allowNull: true
  },
  releaseYear: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'tracks',
  timestamps: false
});

async function initializeDatabase() {
  try {
    console.log("Connecting to database...");
    await sequelize.authenticate();
    console.log("Connection successful.");

    console.log("Syncing models...");
    await sequelize.sync();
    console.log("Database synced. Tables created or already exist.");

  } catch (error) {
    console.error("Database error:", error);

  } finally {
    console.log("Closing database connection...");
    await sequelize.close();
    console.log("Connection closed.");
  }
}

module.exports = { sequelize, Track };