"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { registerFactoryAction, ActionState } from "./actions";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import {
  getPublicPagesDict,
  type PublicLang,
} from "@/lib/i18n/public-pages";

const initialState: ActionState = {};

function readLangCookie(): PublicLang {
  if (typeof document === "undefined") return "ar";
  const match = document.cookie.match(/(?:^|;\s*)public_lang=(ar|tr|en)/);
  if (match && (match[1] === "ar" || match[1] === "tr" || match[1] === "en")) {
    return match[1];
  }
  return "ar";
}

function SubmitButton({
  pendingLabel,
  defaultLabel,
}: {
  pendingLabel: string;
  defaultLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-[#84A282] text-white font-bold py-3.5 rounded-lg hover:bg-[#6c876b] transition disabled:opacity-50 shadow-md"
    >
      {pending ? pendingLabel : defaultLabel}
    </button>
  );
}

export default function RegisterPage() {
  const [state, formAction] = useFormState(registerFactoryAction, initialState);
  const [lang, setLang] = useState<PublicLang>("ar");

  useEffect(() => {
    setLang(readLangCookie());
  }, []);

  const dict = getPublicPagesDict(lang);
  const a = dict.auth;
  const BackIcon = dict.dir === "rtl" ? ArrowRight : ArrowLeft;

  const handleGoogleLogin = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/callback`,
        queryParams: {
          prompt: "select_account",
        },
      },
    });
  };

  return (
    <div
      dir={dict.dir}
      className="relative min-h-screen bg-[#FEFAF3] text-[#1A1B1E] flex flex-col items-center justify-center p-6 selection:bg-[#B8CFB3]"
    >
      {/* زر العودة للموقع */}
      <Link
        href="/"
        className="absolute top-6 start-6 flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-[#84A282] transition bg-white px-4 py-2 rounded-lg border border-[#E5E0D8] shadow-sm"
      >
        <BackIcon className="w-4 h-4" />
        {a.backToSite}
      </Link>

      <Link
        href="/"
        className="text-3xl font-black text-[#84A282] mb-8 tracking-tight"
      >
        {dict.layout.brandName} OS
      </Link>

      <div className="w-full max-w-md bg-white border border-[#E5E0D8] rounded-2xl p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-extrabold mb-2">{a.registerTitle}</h1>
          <p className="text-neutral-500 font-medium">{a.registerSub}</p>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border-2 border-neutral-200 text-[#1A1B1E] font-bold py-3 rounded-lg hover:bg-neutral-50 transition mb-6"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          {a.googleContinue}
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-neutral-200"></div>
          <span className="text-sm text-neutral-400 font-medium">
            {a.orByEmail}
          </span>
          <div className="flex-1 h-px bg-neutral-200"></div>
        </div>

        {state.error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-semibold text-center">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-5">
          <div>
            <label className="block text-sm font-bold mb-2">
              {a.factoryNameLabel}
            </label>
            <input
              name="factoryName"
              type="text"
              placeholder={a.factoryNamePlaceholder}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#84A282] focus:ring-1 focus:ring-[#84A282] transition"
            />
            {state.fieldErrors?.factoryName && (
              <p className="text-xs text-red-600 mt-1.5">
                {state.fieldErrors.factoryName[0]}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-2">
                {a.ownerNameLabel}
              </label>
              <input
                name="ownerName"
                type="text"
                placeholder={a.ownerNamePlaceholder}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#84A282] focus:ring-1 focus:ring-[#84A282]"
              />
              {state.fieldErrors?.ownerName && (
                <p className="text-xs text-red-600 mt-1.5">
                  {state.fieldErrors.ownerName[0]}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">
                {a.phoneLabel}
              </label>
              <input
                name="phone"
                type="tel"
                placeholder="05XXXXXXXX"
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#84A282] focus:ring-1 focus:ring-[#84A282] text-left"
                dir="ltr"
              />
              {state.fieldErrors?.phone && (
                <p className="text-xs text-red-600 mt-1.5">
                  {state.fieldErrors.phone[0]}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">
              {a.emailLabel}
            </label>
            <input
              name="email"
              type="email"
              placeholder="owner@atelier.com"
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#84A282] focus:ring-1 focus:ring-[#84A282] text-left"
              dir="ltr"
            />
            {state.fieldErrors?.email && (
              <p className="text-xs text-red-600 mt-1.5">
                {state.fieldErrors.email[0]}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">
              {a.passwordLabel}
            </label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-[#84A282] focus:ring-1 focus:ring-[#84A282] text-left"
              dir="ltr"
            />
            {state.fieldErrors?.password && (
              <p className="text-xs text-red-600 mt-1.5">
                {state.fieldErrors.password[0]}
              </p>
            )}
          </div>

          <div className="pt-2">
            <SubmitButton
              pendingLabel={a.preparingWorkspace}
              defaultLabel={a.registerBtn}
            />
          </div>
        </form>

        <div className="mt-8 text-center text-sm font-medium text-neutral-500">
          {a.haveAccount}{" "}
          <Link
            href="/login"
            className="text-[#84A282] font-bold hover:underline"
          >
            {a.loginLink}
          </Link>
        </div>
      </div>
    </div>
  );
}