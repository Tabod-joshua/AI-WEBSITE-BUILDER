import React from 'react';

const LivePreview = ({ htmlContent }) => {
    return (
        <div className="flex-1 bg-gray-950 relative h-full flex flex-col">
            {/* Minimal Header (Traffic Lights & Address only) */}
            <div className="bg-gray-900 border-b border-white/5 p-2 flex items-center justify-between">
                <div className="flex gap-1.5 ml-2 w-20">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>

                <div className="flex-1 max-w-md bg-gray-800/50 rounded text-center text-[10px] text-gray-500 py-1 mx-4 font-mono border border-white/5 flex items-center justify-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                    preview.localhost
                </div>

                <div className="w-20" /> {/* Spacer */}
            </div>

            {/* Preview Area */}
            <div className="flex-1 w-full bg-gray-900/50 overflow-hidden flex flex-col items-center justify-center relative">
                {htmlContent ? (
                    <div className="w-full h-full bg-white shadow-2xl overflow-hidden relative">
                        <iframe
                            srcDoc={htmlContent}
                            title="Website Preview"
                            className="w-full h-full border-none"
                            sandbox="allow-scripts"
                        />
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
                        <svg className="w-16 h-16 mb-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <p className="text-sm">Generated website will appear here</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LivePreview;
