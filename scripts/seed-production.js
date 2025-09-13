const mongoose = require('mongoose');
const Audio = require('../models/Audio');

// Use production environment variables
require('dotenv').config({ path: '.env.production' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined in .env.production');
  process.exit(1);
}

async function seedProductionDatabase() {
  try {
    console.log('🌱 Seeding production database...');
    
    await mongoose.connect(MONGODB_URI);
    
    // Clear existing data
    await Audio.deleteMany({});
    
    // Insert production data
    const audioData = [
      {
        language: 'english',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        name: 'English Demo',
        description: 'High-quality English voice sample'
      },
      {
        language: 'arabic',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        name: 'Arabic Demo',
        description: 'High-quality Arabic voice sample'
      },
      {
        language: 'spanish',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        name: 'Spanish Demo',
        description: 'High-quality Spanish voice sample'
      },
      {
        language: 'french',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        name: 'French Demo',
        description: 'High-quality French voice sample'
      },
      {
        language: 'german',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        name: 'German Demo',
        description: 'High-quality German voice sample'
      }
    ];
    
    await Audio.insertMany(audioData);
    console.log('✅ Production database seeded successfully!');
    console.log(`📊 Added ${audioData.length} language entries`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding production database:', error);
    process.exit(1);
  }
}

seedProductionDatabase();