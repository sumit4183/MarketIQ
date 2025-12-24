import React from 'react';

export function AccountInfo() {
    return (
        <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-white mb-1">Account Information</h2>
                <p className="text-sm text-gray-500">Update your account details</p>
            </div>

            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2" suppressHydrationWarning>
                        <label className="text-xs font-medium text-gray-400">Full Name</label>
                        <input
                            type="text"
                            defaultValue="John Doe"
                            className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/20"
                            suppressHydrationWarning
                        />
                    </div>
                    <div className="space-y-2" suppressHydrationWarning>
                        <label className="text-xs font-medium text-gray-400">Email</label>
                        <input
                            type="email"
                            defaultValue="john@example.com"
                            className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/20"
                            suppressHydrationWarning
                        />
                    </div>
                </div>

                <div className="space-y-2" suppressHydrationWarning>
                    <label className="text-xs font-medium text-gray-400">Current Password</label>
                    <input
                        type="password"
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/20"
                        suppressHydrationWarning
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2" suppressHydrationWarning>
                        <label className="text-xs font-medium text-gray-400">New Password</label>
                        <input
                            type="password"
                            className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/20"
                            suppressHydrationWarning
                        />
                    </div>
                    <div className="space-y-2" suppressHydrationWarning>
                        <label className="text-xs font-medium text-gray-400">Confirm Password</label>
                        <input
                            type="password"
                            className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/20"
                            suppressHydrationWarning
                        />
                    </div>
                </div>

                <button className="px-6 py-2 bg-white text-black rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors">
                    Update Account
                </button>
            </div>
        </div>
    );
}
