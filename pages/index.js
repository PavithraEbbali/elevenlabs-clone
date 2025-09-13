import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import axios from 'axios';

export default function Home() {
  const [activeTab, setActiveTab] = useState('text-to-speech');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [availableLanguages, setAvailableLanguages] = useState([]);
  const audioRef = useRef(null);

  const tabs = [
    'TEXT TO SPEECH', 'AGENTS', 'MUSIC', 'SPEECH TO TEXT', 
    'DUBBING', 'VOICE CLONING', 'ELEVENREADER'
  ];

  // Fetch available languages when component mounts
  useEffect(() => {
    const fetchAvailableLanguages = async () => {
      try {
        const response = await axios.get('/api/audio');
        const languages = response.data.data.map(item => item.language);
        setAvailableLanguages(languages);
        
        // Set the first language as default if selectedLanguage doesn't exist
        if (languages.length > 0 && !languages.includes(selectedLanguage)) {
          setSelectedLanguage(languages[0]);
        }
      } catch (error) {
        console.error('Error fetching available languages:', error);
        // Fallback to default languages
        setAvailableLanguages(['english', 'arabic']);
      }
    };
    
    fetchAvailableLanguages();
  }, []);

  // Fetch audio URL when language changes
  useEffect(() => {
    const fetchAudioUrl = async () => {
      if (!selectedLanguage) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await axios.get(`/api/audio/${selectedLanguage}`);
        setAudioUrl(response.data.data.url);
      } catch (error) {
        console.error('Error fetching audio URL:', error);
        setError(`Failed to load audio for ${selectedLanguage}`);
        
        // Fallback to placeholder URLs
        setAudioUrl(selectedLanguage === 'english' 
          ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' 
          : 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAudioUrl();
  }, [selectedLanguage]);

  // Handle audio playback
  const handlePlayAudio = async () => {
    if (!audioUrl) return;
    
    if (audioRef.current) {
      try {
        setIsPlaying(true);
        setError(null);
        
        // If audio is already playing, reset it
        if (!audioRef.current.paused) {
          audioRef.current.currentTime = 0;
        }
        
        audioRef.current.src = audioUrl;
        await audioRef.current.play();
        
        audioRef.current.onended = () => {
          setIsPlaying(false);
        };
        
        audioRef.current.onerror = () => {
          setIsPlaying(false);
          setError('Failed to play audio. Please try again.');
        };
      } catch (error) {
        console.error('Error playing audio:', error);
        setIsPlaying(false);
        setError('Failed to play audio. Please try again.');
      }
    }
  };

  // Handle download
  const handleDownload = () => {
    if (audioUrl) {
      const link = document.createElement('a');
      link.href = audioUrl;
      link.download = `audio-${selectedLanguage}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>ElevenLabs Clone</title>
        <meta name="description" content="ElevenLabs UI Clone" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Enhanced Header with Navigation */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold text-gray-900">ElevenLabs</div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Products</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Use Cases</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Pricing</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Blog</a>
            </nav>
            <div className="flex space-x-4">
              <button className="px-4 py-2 text-gray-600 text-sm font-medium hover:text-gray-900">SIGN UP</button>
              <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded hover:bg-gray-800">
                CONTACT SALES
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Voice Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            The most realistic and versatile AI speech software ever created.
            Generate lifelike speech in any language and voice.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800">
              Get Started
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50">
              Listen to Samples
            </button>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 border-b">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`py-4 text-sm font-medium whitespace-nowrap ${
                activeTab === tab.toLowerCase().replace(/\s+/g, '-')
                  ? 'border-b-2 border-black text-black'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab(tab.toLowerCase().replace(/\s+/g, '-'))}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'text-to-speech' && (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Text to Speech</h1>
            
            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}
            
            {/* Text Editor */}
            <div className="bg-white border rounded-lg p-4 mb-6">
              <div className="min-h-[200px] p-4 border rounded">
                In the ancient land of Elàoria, where skies shimmered and forests whispered secrets to the wind, lived a dragon named Zephyros. [sarcastically] Not the "burn it all down" kind... [chuckles] but he was gentle, wise, with eyes like old stars. [whispers] Even the birds fell silent when he passed.
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <button 
                  className="px-4 py-2 bg-black text-white rounded flex items-center disabled:opacity-50"
                  onClick={handlePlayAudio}
                  disabled={isPlaying || isLoading || !audioUrl || availableLanguages.length === 0}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Loading...
                    </>
                  ) : isPlaying ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Playing...
                    </>
                  ) : (
                    'Play'
                  )}
                </button>
                <button 
                  className="px-4 py-2 border rounded flex items-center disabled:opacity-50"
                  onClick={handleDownload}
                  disabled={!audioUrl || availableLanguages.length === 0}
                >
                  Download
                </button>
              </div>
              
              <div className="flex items-center space-x-2">
                <span>Language:</span>
                <select 
                  className="border rounded px-3 py-2"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  disabled={isLoading || availableLanguages.length === 0}
                >
                  {availableLanguages.length === 0 ? (
                    <option value="">Loading languages...</option>
                  ) : (
                    availableLanguages.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang.charAt(0).toUpperCase() + lang.slice(1)}
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>
            
            {/* Voice Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="border rounded-lg p-4">
                <h3 className="font-medium mb-3">Voice Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Stability</label>
                    <input type="range" min="0" max="100" className="w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Similarity Boost</label>
                    <input type="range" min="0" max="100" className="w-full" />
                  </div>
                </div>
              </div>
              
              <div className="border rounded-lg p-4">
                <h3 className="font-medium mb-3">Voice Options</h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>Announcer</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>Sergeant</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>Jessica</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Placeholder for other tabs */}
        {activeTab !== 'text-to-speech' && (
          <div className="text-center py-12 text-gray-500">
            This tab is not implemented in this demo.
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-600 mb-4">Powered by Eleven v2 (alpha)</p>
          <button className="px-6 py-3 bg-black text-white rounded font-medium">
            EXPERIENCE THE FULL AUDIO AI PLATFORM
          </button>
        </div>
      </footer>

      {/* Hidden audio element */}
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}