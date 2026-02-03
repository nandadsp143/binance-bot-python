import React, { useState } from 'react';
import Terminal from './components/Terminal';
import Logger from './components/Logger';
import PythonGenerator from './components/PythonGenerator';
import { Settings, Layout, Code, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'demo' | 'generator'>('demo');
  const [apiKey, setApiKey] = useState('');
  const [apiSecret, setApiSecret] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center font-bold text-white text-lg">
                B
              </div>
              <span className="font-bold text-lg tracking-tight">Testnet Bot <span className="text-slate-500 font-normal">& Generator</span></span>
            </div>
            
            <div className="flex items-center gap-4">
               <button
                onClick={() => setActiveTab('demo')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                  activeTab === 'demo' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layout size={16} /> Interactive Demo
              </button>
              <button
                onClick={() => setActiveTab('generator')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                  activeTab === 'generator' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code size={16} /> Python Generator
              </button>
              
              <div className="h-6 w-px bg-slate-800 mx-2" />
              
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-full transition-colors ${showSettings ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
              >
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Settings Panel */}
      {showSettings && (
        <div className="bg-slate-900 border-b border-slate-800 py-6 animate-in slide-in-from-top-4 duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-white mb-2">Binance Testnet API Key</h3>
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-sm text-slate-300 font-mono focus:border-blue-500 outline-none"
                  placeholder="Paste API Key here..."
                />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Binance Testnet Secret Key</h3>
                <input
                  type="password"
                  value={apiSecret}
                  onChange={(e) => setApiSecret(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-sm text-slate-300 font-mono focus:border-blue-500 outline-none"
                  placeholder="Paste Secret Key here..."
                />
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500 flex items-center gap-1">
              <ExternalLink size={12} />
              Keys are stored in memory only. Get keys from <a href="https://testnet.binancefuture.com/en/futures/BTCUSDT" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">testnet.binancefuture.com</a>
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'demo' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Terminal */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-blue-900/20 border border-blue-800 rounded p-4 text-sm text-blue-200 mb-4">
                 <p className="font-semibold mb-1">Interactive React Demo</p>
                 <p className="opacity-80">This tab demonstrates the "Bonus: Lightweight UI" requirement. It implements the trading logic in TypeScript directly in the browser.</p>
                 <p className="mt-2 text-xs opacity-60">Note: Browser CORS policies may block direct API calls. Use a CORS extension or check the logs for the mock fallback.</p>
              </div>
              <Terminal apiKey={apiKey} apiSecret={apiSecret} />
            </div>

            {/* Right Column: Logs */}
            <div className="lg:col-span-7">
               <Logger />
            </div>
          </div>
        ) : (
          <PythonGenerator />
        )}
      </main>
    </div>
  );
};

export default App;