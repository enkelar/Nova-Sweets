const mongoose = require('mongoose');

module.exports = async () => {
  const connectionString = process.env.DB_URI || process.env.DB_URL;
  if (!connectionString) {
    throw new Error('Database connection string is missing. Set DB_URI or DB_URL in .env');
  }

  try {
    await mongoose.connect(connectionString);
    console.log('Connected to the database successfully');
  } catch (error) {
    console.error('Error connecting to the database:', error.message);
    throw error;
  }
};
