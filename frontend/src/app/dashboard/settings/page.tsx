'use client';

import React from 'react';
import { AccountInfo } from '@/components/settings/AccountInfo';
import { NotificationPrefs } from '@/components/settings/NotificationPrefs';
import DisplayPrefs from '@/components/settings/DisplayPrefs';
import { DangerZone } from '@/components/settings/DangerZone';

export default function SettingsPage() {
    return (
        <div className="max-w-[800px] mx-auto pb-12">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
                <p className="text-sm text-gray-500">Manage your account and preferences</p>
            </div>

            <div className="space-y-8">
                <AccountInfo />
                <NotificationPrefs />
                <DisplayPrefs />
                <DangerZone />
            </div>
        </div>
    );
}
