import dbConnect from '../../../lib/dbConnect';
import Audio from '../../../models/Audio';

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  switch (method) {
    case 'GET':
      try {
        const audioFiles = await Audio.find({});
        res.status(200).json({ success: true, data: audioFiles });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case 'POST':
      try {
        const audio = await Audio.create(req.body);
        res.status(201).json({ success: true, data: audio });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    default:
      res.status(400).json({ success: false, error: 'Method not allowed' });
      break;
  }
}