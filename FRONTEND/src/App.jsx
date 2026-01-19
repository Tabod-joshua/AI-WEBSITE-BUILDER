import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import PromptInput from './components/PromptInput';
import LivePreview from './components/LivePreview';
import CodeView from './components/CodeView';
import './index.css';

function App() {
  const [history, setHistory] = useState([]);
  const [currentCode, setCurrentCode] = useState('');
  const [promptValue, setPromptValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState('preview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleGenerate = async (prompt) => {
    setIsLoading(true);
    if (window.innerWidth < 1024) setSidebarOpen(false); // Close sidebar on mobile when generating

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (data.html) {
        setCurrentCode(data.html);
        setHistory(prev => [{ prompt, code: data.html, timestamp: new Date() }, ...prev]);
      }
    } catch (error) {
      console.error("Error generating website:", error);
      alert("Failed to connect to backend.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadHistory = (item) => {
    setCurrentCode(item.code);
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  const handleExport = () => {
    if (!currentCode) return;
    const blob = new Blob([currentCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'website.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden font-sans bg-grid-pattern">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[128px]" />
      </div>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 z-50 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <Sidebar
          history={history}
          onLoadHistory={handleLoadHistory}
          onExport={handleExport}
        />
        {/* Close button for mobile sidebar */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden absolute top-4 right-[-3rem] p-2 bg-gray-900 border border-white/5 rounded-full text-gray-400"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Top Navbar */}
        <header className="h-16 px-4 lg:px-6 flex items-center justify-between border-b border-white/5 bg-gray-900/10 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-gray-400"
            >
              <Menu size={20} />
            </button>
            <div className="text-sm font-medium text-gray-400 font-display tracking-wide hidden sm:block">
              {viewMode === 'preview' ? 'Live Preview' : 'Source Code'}
            </div>
          </div>

          <div className="flex bg-gray-900/50 p-1 rounded-lg border border-white/5">
            <button
              onClick={() => setViewMode('preview')}
              className={`px-3 sm:px-4 py-1.5 rounded-md text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-all ${viewMode === 'preview' ? 'bg-accent-600 text-white shadow-lg shadow-accent-500/20' : 'text-gray-400 hover:text-white'
                }`}
            >
              Preview
            </button>
            <button
              onClick={() => setViewMode('code')}
              className={`px-3 sm:px-4 py-1.5 rounded-md text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-all ${viewMode === 'code' ? 'bg-accent-600 text-white shadow-lg shadow-accent-500/20' : 'text-gray-400 hover:text-white'
                }`}
            >
              Code
            </button>
          </div>
        </header>

        <main className="flex-1 relative flex flex-col overflow-hidden">
          <div className="flex-1 relative bg-gray-900/20 backdrop-blur-sm m-2 sm:m-4 rounded-xl sm:rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
            {viewMode === 'preview' ? (
              <LivePreview htmlContent={currentCode} />
            ) : (
              <CodeView code={currentCode} />
            )}

            {/* Empty State */}
            {!currentCode && !isLoading && (
              <div className="absolute inset-0 z-20 bg-gray-950/80 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8">
                <div className="w-full max-w-3xl text-center space-y-6 sm:space-y-10">
                  <div className="space-y-2 sm:space-y-4">
                    <span className="px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-[10px] font-bold uppercase tracking-widest">
                      AI Website Generator
                    </span>
                    <h2 className="text-4xl sm:text-6xl font-bold tracking-tight font-display text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500">
                      Build the web,<br /> <span className="text-white">instantly.</span>
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-lg max-w-xl mx-auto leading-relaxed">
                      Transform natural language into production-ready code.
                      Powered by deep learning, optimized for modern design.
                    </p>
                  </div>

                  <div className="pt-2 sm:pt-4 w-full">
                    <PromptInput
                      value={promptValue}
                      onChange={setPromptValue}
                      onSubmit={handleGenerate}
                      isLoading={isLoading}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Loading */}
            {isLoading && (
              <div className="absolute inset-0 bg-gray-950/90 backdrop-blur-xl flex flex-col items-center justify-center z-30">
                <div className="relative w-20 h-20 sm:w-32 sm:h-32 mb-4 sm:mb-8">
                  <div className="absolute inset-0 rounded-full border-t-2 border-accent-500 animate-spin" />
                  <div className="absolute inset-4 rounded-full border-b-2 border-purple-500 animate-spin-reverse" />
                  <div className="absolute inset-[40%] bg-accent-500/20 blur-xl rounded-full animate-pulse" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-2">Generating...</h3>
                <p className="text-gray-500 font-mono text-[10px] sm:text-xs">Writing HTML, CSS, and JS</p>
              </div>
            )}
          </div>

          {/* Bottom Bar */}
          {currentCode && !isLoading && (
            <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-40">
              <div className="bg-gray-900/90 backdrop-blur-xl p-2 sm:p-3 rounded-2xl border border-white/10 shadow-2xl">
                <PromptInput
                  value={promptValue}
                  onChange={setPromptValue}
                  onSubmit={handleGenerate}
                  isLoading={isLoading}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
