import React from 'react';

const PromptInput = ({ value, onChange, onSubmit, isLoading }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (value.trim() && !isLoading) {
            onSubmit(value);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="relative group">
                {/* Glow Backing */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-600 to-purple-600 rounded-2xl blur opacity-30 group-focus-within:opacity-75 transition duration-500"></div>

                <div className="relative flex items-center bg-gray-900 rounded-2xl p-1.5 shadow-2xl border border-white/10 ring-1 ring-white/5 input-glow">
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder="Describe your site (e.g., 'Modern SaaS landing page')..."
                        className="flex-1 bg-transparent text-white px-5 py-4 focus:outline-none text-base placeholder-gray-500 w-full font-medium"
                        disabled={isLoading}
                    />

                    <button
                        type="submit"
                        disabled={isLoading || !value.trim()}
                        className={`
              mr-1 px-6 py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300
              ${isLoading
                                ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                : 'bg-accent-600 hover:bg-accent-500 text-white shadow-lg shadow-accent-500/20 hover:scale-[1.02] active:scale-95'
                            }
            `}
                    >
                        {isLoading ? (
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Thinking</span>
                            </div>
                        ) : (
                            <span className="flex items-center gap-2">
                                Generate
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </span>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PromptInput;
