import React from 'react';

export default function DisplayPrefs() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-white mb-1">Display Preferences</h2>
                <p className="text-sm text-gray-500">Customize your viewing experience</p>
            </div>

            <div className="space-y-6 max-w-xs">
                <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400">Theme</label>
                    <select className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20">
                        <option>Dark</option>
                        <option>Light</option>
                        <option>System</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400">Timezone</label>
                    <select className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20">
                        <option>Eastern (EST)</option>
                        <option>Pacific (PST)</option>
                        <option>Central (CST)</option>
                        <option>UTC</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-400">Default Currency</label>
                    <select className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/20">
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>GBP (£)</option>
                        <option>JPY (¥)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
