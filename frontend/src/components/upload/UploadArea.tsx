import React from 'react';
import { CloudUpload } from 'lucide-react';

export function UploadArea() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-8 text-center border-dashed border-2 border-white/10 hover:border-white/20 transition-colors cursor-pointer h-[300px] flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-6">
                <CloudUpload className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Upload CSV File</h3>
            <p className="text-sm text-gray-500 mb-8 max-w-xs mx-auto">
                Drag and drop your broker export file here, or click to browse files
            </p>
            <button className="px-6 py-3 bg-[#1A1A1A] border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors mb-6">
                Select File
            </button>
            <p className="text-[10px] text-gray-600">
                Supports: TD Ameritrade, Fidelity, Interactive Brokers, Robinhood
            </p>
        </div>
    );
}
