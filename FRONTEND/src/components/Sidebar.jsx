import React from 'react';

const Sidebar = ({ history, onLoadHistory, onExport }) => {
    return (
        <div className="w-72 bg-gray-950/50 backdrop-blur-xl border-r border-white/5 flex flex-col h-screen z-20 transition-all duration-300">
            {/* Brand Header */}
            <div className="p-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/20">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold font-display text-white tracking-wide">
                            WebGen AI
                        </h1>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mt-0.5">
                            Qwen3 Engine
                        </p>
                    </div>
                </div>
            </div>

            {/* History List */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4 px-2">
                    Your Projects
                </div>

                {history.length === 0 ? (
                    <div className="text-center p-6 border border-dashed border-white/5 rounded-2xl">
                        <p className="text-gray-600 text-xs leading-relaxed">Generated websites will be saved here automatically.</p>
                    </div>
                ) : (
                    <ul className="space-y-2">
                        {history.map((item, idx) => (
                            <li
                                key={idx}
                                onClick={() => onLoadHistory(item)}
                                className="group cursor-pointer p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-200"
                            >
                                <div className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors truncate">
                                    {item.prompt}
                                </div>
                                <div className="text-[10px] text-gray-600 group-hover:text-gray-500 mt-1">
                                    {item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : 'Just now'}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-white/5 bg-black/20">
                <button
                    onClick={onExport}
                    className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-lg border border-white/5 transition-all duration-200 text-sm font-medium group"
                >
                    <svg className="w-4 h-4 text-gray-500 group-hover:text-accent-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export Code
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
