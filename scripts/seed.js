const mongoose = require('mongoose');
const Audio = require('../models/Audio');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/elevenlabs-clone';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    
    // Clear existing data
    await Audio.deleteMany({});
    
    // Insert new data
    const audioData = [
      {
        language: 'english',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        name: 'English Demo Audio',
        description: 'Sample audio for English language'
      },
      {
        language: 'arabic',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        name: 'Arabic Demo Audio',
        description: 'Sample audio for Arabic language'
      },
    ];
    
    await Audio.insertMany(audioData);
    console.log('Database seeded successfully with audio files');
    console.log('English audio:', audioData[0].url);
    console.log('Arabic audio:', audioData[1].url);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();