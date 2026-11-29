'use client';

import React, { useState, useTransition } from 'react';
import { Bell, X } from 'lucide-react';
import { markPlatformMessageReadAction } from '@/app/workspace/notification-actions';

export interface PlatformNotificationItem {
  id: string;
  factory_id: string | null;
  title: string;
  body: string;
  created_at: string;
}

interface PlatformNotificationsBannerProps {
  messages: PlatformNotificationItem[];
}

export default function PlatformNotificationsBanner({
  messages,
}: PlatformNotificationsBannerProps) {
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const visibleMessages = messages.filter((m) => !dismissedIds.includes(m.id));
  if (visibleMessages.length === 0) return null;

  const handleDismiss = (msg: PlatformNotificationItem) => {
    setDismissedIds((prev) => [...prev, msg.id]);
    // إذا كانت الرسالة مخصصة لهذا المصنع نعلّمها كمقروءة في قاعدة البيانات
    if (msg.factory_id) {
      startTransition(async () => {
        await markPlatformMessageReadAction(msg.id);
      });
    }
  };

  return (
    <div className="space-y-2 mb-4">
      {visibleMessages.map((msg) => (
        <div
          key={msg.id}
          className="rounded-xl border border-[#84A282] bg-[#F6E2E9]/60 px-4 py-3 flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#84A282] text-[#FEFAF3] flex items-center justify-center shrink-0 mt-0.5">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#1A1B1E]">{msg.title}</h3>
              <p className="text-xs sm:text-sm text-[#1A1B1E]/85 mt-0.5 leading-relaxed whitespace-pre-line">
                {msg.body}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isPending}
            onClick={() => handleDismiss(msg)}
            className="p-1.5 rounded-lg text-[#1A1B1E]/60 hover:text-[#1A1B1E] hover:bg-white/60 transition-colors shrink-0"
            title="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}