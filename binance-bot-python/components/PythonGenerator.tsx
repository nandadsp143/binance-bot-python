import React, { useState } from 'react';
import { generatePythonSolution } from '../services/gemini';
import { GeneratedFile } from '../types';
import { Loader2, Code, Copy, Check } from 'lucide-react';

const PythonGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<GeneratedFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('main.py');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const generatedFiles = await generatePythonSolution();
      setFiles(generatedFiles);
      if (generatedFiles.length > 0) {
        setActiveTab(generatedFiles[0].filename);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to generate code');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    const currentFile = files.find(f => f.filename === activeTab);
    if (currentFile) {
      navigator.clipboard.writeText(currentFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 shadow-xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Code className="text-purple-400" />
              Python Solution Generator
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-2xl">
              This tool uses the Gemini API to generate the specific Python code required for your interview task.
              It will produce a structure with <code>client.py</code>, <code>orders.py</code>, and <code>main.py</code>.
            </p>
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded font-bold shadow-lg shadow-purple-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Code />}
            Generate Python Code
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-900/20 border border-red-800 rounded text-red-300 text-sm mb-4">
            Error: {error}
          </div>
        )}

        {files.length > 0 && (
          <div className="bg-slate-900 rounded border border-slate-700 overflow-hidden flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-slate-700 bg-slate-950">
              {files.map((file) => (
                <button
                  key={file.filename}
                  onClick={() => setActiveTab(file.filename)}
                  className={`px-4 py-3 text-sm font-mono border-r border-slate-800 transition-colors ${
                    activeTab === file.filename
                      ? 'bg-slate-800 text-purple-300 border-b-2 border-b-purple-500'
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {file.filename}
                </button>
              ))}
              <div className="flex-1" />
              <button
                onClick={copyToClipboard}
                className="px-4 text-slate-400 hover:text-white flex items-center gap-2 text-xs uppercase font-bold tracking-wider"
              >
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {/* Code Content */}
            <div className="p-0 overflow-hidden relative group">
               {files.map((file) => (
                 <div key={file.filename} className={activeTab === file.filename ? 'block' : 'hidden'}>
                   <pre className="p-4 text-sm font-mono text-slate-300 overflow-x-auto max-h-[500px] bg-slate-900">
                     {file.content}
                   </pre>
                 </div>
               ))}
            </div>
          </div>
        )}
        
        {!loading && files.length === 0 && !error && (
          <div className="text-center py-20 border-2 border-dashed border-slate-700 rounded-lg">
            <Code className="mx-auto text-slate-600 mb-4" size={48} />
            <p className="text-slate-500">Click "Generate Python Code" to create the interview solution.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PythonGenerator;