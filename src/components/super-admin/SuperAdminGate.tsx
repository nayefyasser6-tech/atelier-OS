'use client';

import React, { useState, useTransition } from 'react';
import { Lock } from 'lucide-react';
import { verifySuperAdminPasswordAction } from '@/app/super-admin/lock-action';

export default function SuperAdminGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (unlocked) {
    return <>{children}</>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    startTransition(async () => {
      const res = await verifySuperAdminPasswordAction(password);
      if (!res.success) {
        setErrorMsg(res.error || 'كلمة المرور غير صحيحة.');
        setPassword('');
        return;
      }
      setUnlocked(true);
    });
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#FEFAF3] flex items-center justify-center p-4"
    >
      <div className="w-full max-w-sm rounded-3xl border border-[#B8CFB3] bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#1A1B1E] text-white flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-black text-[#1A1B1E]">
            بوابة السوبر أدمن
          </h1>
          <p className="text-xs font-bold text-[#1A1B1E]/60">
            أدخل كلمة مرور الحماية لفتح لوحة التحكم
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="كلمة مرور القفل"
            required
            autoFocus
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 py-3 text-sm font-bold text-[#1A1B1E] outline-none focus:border-[#84A282]"
          />

          {errorMsg && (
            <p className="rounded-xl bg-[#F6E2E9] px-3 py-2 text-xs font-bold text-[#1A1B1E]">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending || !password}
            className="w-full rounded-xl bg-[#1A1B1E] py-3 text-sm font-black text-white hover:opacity-90 transition disabled:opacity-50"
          >
            {isPending ? 'جاري التحقق...' : 'فتح اللوحة'}
          </button>
        </form>
      </div>
    </div>
  );
}