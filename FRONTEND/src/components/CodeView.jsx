import React from 'react';

const CodeView = ({ code }) => {
    return (
        <div className="h-full bg-gray-900 text-gray-300 p-4 overflow-auto font-mono text-xs">
            <pre className="whitespace-pre-wrap">{code}</pre>
        </div>
    );
};

export default CodeView;
