'use client';

import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import api from '@/lib/api';
import { useAuth } from '@/lib/auth';

export function DangerZone() {
    const [showConfirm, setShowConfirm] = useState(false);
    const { logout } = useAuth();

    const handleDelete = async () => {
        try {
            await api.deleteAccount();
            logout();
        } catch (error) {
            console.error('Failed to delete account:', error);
        }
    };

    return (
        <div className="border border-red-500/20 rounded-xl p-6 bg-red-500/5 relative">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-red-500 mb-1">Danger Zone</h2>
                <p className="text-sm text-gray-500">Irreversible actions</p>
            </div>

            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-medium text-white">Delete Account</h3>
                    <p className="text-xs text-gray-500">Permanently delete your account and all data</p>
                </div>
                <button
                    onClick={() => setShowConfirm(true)}
                    className="px-4 py-2 bg-red-900/30 border border-red-500/30 text-red-400 rounded-lg text-sm font-bold hover:bg-red-900/50 transition-colors"
                >
                    Delete Account
                </button>
            </div>

            {/* Confirmation Modal */}
            {showConfirm && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-6">
                    <div className="bg-[#111111] border border-white/10 rounded-xl p-8 max-w-sm w-full shadow-2xl transform transition-all scale-100">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500 mb-2">
                                <AlertTriangle className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-xl">Are you sure?</h3>
                                <p className="text-gray-400 mt-2">
                                    This action cannot be undone. All your data will be permanently lost.
                                </p>
                            </div>
                            <div className="flex gap-3 justify-center mt-6">
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-bold transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg text-sm font-bold transition-colors"
                                >
                                    Yes, Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
