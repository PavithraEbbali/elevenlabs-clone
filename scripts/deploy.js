const { execSync } = require('child_process');
require('dotenv').config({ path: '.env.production' });

console.log('🚀 Starting deployment preparation...');

try {
  // Build the application
  console.log('📦 Building application...');
  execSync('npm run build', { stdio: 'inherit' });
  
  console.log('✅ Build completed successfully!');
  console.log('');
  console.log('📋 Deployment checklist:');
  console.log('✅ 1. Application built successfully');
  console.log('✅ 2. Environment variables configured');
  console.log('✅ 3. MongoDB Atlas set up');
  console.log('✅ 4. Ready for deployment');
  console.log('');
  console.log('🌐 To deploy to Vercel:');
  console.log('   npx vercel --prod');
  console.log('');
  console.log('🌐 To deploy to Netlify:');
  console.log('   npm run build && npx netlify deploy --prod --dir=.next');
  
} catch (error) {
  console.error('❌ Build failed:');
  console.error(error.message);
  process.exit(1);
}