import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Admin() {
  const [audioFiles, setAudioFiles] = useState([]);
  const [formData, setFormData] = useState({
    language: '',
    url: '',
    name: '',
    description: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchAudioFiles();
  }, []);

  const fetchAudioFiles = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get('/api/audio');
      setAudioFiles(response.data.data);
    } catch (error) {
      console.error('Error fetching audio files:', error);
      setMessage('Error fetching audio files');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingId) {
        await axios.put(`/api/audio/${formData.language}`, formData);
        setMessage('Audio updated successfully');
      } else {
        await axios.post('/api/audio', formData);
        setMessage('Audio added successfully');
      }
      setFormData({ language: '', url: '', name: '', description: '' });
      setEditingId(null);
      // Refresh the audio files list after successful operation
      await fetchAudioFiles();
    } catch (error) {
      console.error('Error saving audio:', error);
      setMessage('Error saving audio: ' + (error.response?.data?.error || error.message));
    } finally {
      setIsLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleEdit = (audio) => {
    setFormData({
      language: audio.language,
      url: audio.url,
      name: audio.name || '',
      description: audio.description || ''
    });
    setEditingId(audio._id);
  };

  const handleDelete = async (language) => {
    if (confirm('Are you sure you want to delete this audio?')) {
      setIsLoading(true);
      try {
        await axios.delete(`/api/audio/${language}`);
        setMessage('Audio deleted successfully');
        // Refresh the audio files list after deletion
        await fetchAudioFiles();
      } catch (error) {
        console.error('Error deleting audio:', error);
        setMessage('Error deleting audio: ' + (error.response?.data?.error || error.message));
      } finally {
        setIsLoading(false);
        setTimeout(() => setMessage(''), 3000);
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Audio Management</h1>
      
      {message && (
        <div className={`p-4 mb-4 rounded ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {message}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Audio' : 'Add New Audio'}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Language *</label>
            <input
              type="text"
              value={formData.language}
              onChange={(e) => setFormData({...formData, language: e.target.value})}
              className="w-full p-2 border rounded"
              required
              disabled={editingId} // Disable language field when editing
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Audio URL *</label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({...formData, url: e.target.value})}
              className="w-full p-2 border rounded"
              required
              placeholder="https://example.com/audio.mp3"
            />
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Name (Optional)</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-2 border rounded"
            placeholder="Friendly name for this audio"
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Description (Optional)</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full p-2 border rounded"
            rows="3"
            placeholder="Description of this audio file"
          />
        </div>
        
        <div className="flex space-x-2">
          <button 
            type="submit" 
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : (editingId ? 'Update Audio' : 'Add Audio')}
          </button>
          
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setFormData({ language: '', url: '', name: '', description: '' });
                setEditingId(null);
              }}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Audio Files</h2>
          <button 
            onClick={fetchAudioFiles} 
            className="bg-green-500 text-white px-3 py-1 rounded text-sm"
            disabled={isLoading}
          >
            Refresh
          </button>
        </div>
        
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-2">Loading audio files...</p>
          </div>
        ) : audioFiles.length === 0 ? (
          <div className="bg-white p-8 text-center rounded shadow-md">
            <p className="text-gray-500">No audio files found. Add one using the form above.</p>
          </div>
        ) : (
          <div className="bg-white shadow-md rounded overflow-hidden">
            {audioFiles.map((audio) => (
              <div key={audio._id} className="p-4 border-b flex justify-between items-center">
                <div className="flex-1">
                  <h3 className="font-medium text-lg">{audio.language}</h3>
                  <p className="text-sm text-gray-600 break-all">{audio.url}</p>
                  {audio.name && <p className="text-sm mt-1"><strong>Name:</strong> {audio.name}</p>}
                  {audio.description && <p className="text-sm mt-1"><strong>Description:</strong> {audio.description}</p>}
                  <p className="text-xs text-gray-500 mt-1">
                    Added: {new Date(audio.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(audio)}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                    disabled={isLoading}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(audio.language)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                    disabled={isLoading}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}