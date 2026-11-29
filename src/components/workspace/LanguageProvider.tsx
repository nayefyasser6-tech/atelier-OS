'use client';

import React, { createContext, useContext } from 'react';
import {
  getWorkspaceDict,
  type WorkspaceDictionary,
  type WorkspaceLang,
} from '@/lib/i18n/workspace';

interface LanguageContextValue {
  lang: WorkspaceLang;
  dir: 'rtl' | 'ltr';
  t: WorkspaceDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'ar',
  dir: 'rtl',
  t: getWorkspaceDict('ar'),
});

export function LanguageProvider({
  lang,
  children,
}: {
  lang: WorkspaceLang;
  children: React.ReactNode;
}) {
  const t = getWorkspaceDict(lang);

  return (
    <LanguageContext.Provider value={{ lang, dir: t.dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useWorkspaceLang() {
  return useContext(LanguageContext);
}