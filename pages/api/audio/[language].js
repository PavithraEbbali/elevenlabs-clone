import dbConnect from '../../../lib/dbConnect';
import Audio from '../../../models/Audio';

export default async function handler(req, res) {
  const {
    query: { language },
    method,
  } = req;

  // Validate language parameter
  if (!language || typeof language !== 'string') {
    return res.status(400).json({ 
      success: false, 
      error: 'Valid language parameter is required' 
    });
  }

  try {
    await dbConnect();
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      error: 'Database connection failed' 
    });
  }

  switch (method) {
    case 'GET':
      try {
        const audio = await Audio.findOne({ language: language.toLowerCase() });
        
        if (!audio) {
          return res.status(404).json({ 
            success: false, 
            error: `Audio not found for language: ${language}`,
            suggestion: 'Available languages: english, arabic' 
          });
        }
        
        res.status(200).json({ success: true, data: audio });
      } catch (error) {
        res.status(500).json({ 
          success: false, 
          error: error.message 
        });
      }
      break;
      
    case 'PUT':
      try {
        const audio = await Audio.findOneAndUpdate(
          { language: language.toLowerCase() },
          req.body,
          { new: true, runValidators: true }
        );
        
        if (!audio) {
          return res.status(404).json({ 
            success: false, 
            error: `Audio not found for language: ${language}` 
          });
        }
        
        res.status(200).json({ success: true, data: audio });
      } catch (error) {
        res.status(400).json({ 
          success: false, 
          error: error.message 
        });
      }
      break;
      
    case 'DELETE':
      try {
        const deletedAudio = await Audio.deleteOne({ 
          language: language.toLowerCase() 
        });
        
        if (deletedAudio.deletedCount === 0) {
          return res.status(404).json({ 
            success: false, 
            error: `Audio not found for language: ${language}` 
          });
        }
        
        res.status(200).json({ 
          success: true, 
          message: `Audio for ${language} deleted successfully` 
        });
      } catch (error) {
        res.status(400).json({ 
          success: false, 
          error: error.message 
        });
      }
      break;
      
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      res.status(405).json({ 
        success: false, 
        error: `Method ${method} not allowed` 
      });
      break;
  }
}