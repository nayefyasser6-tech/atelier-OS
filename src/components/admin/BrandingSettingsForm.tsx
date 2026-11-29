'use client';

import { useState, useTransition } from 'react';
import {
  Palette,
  Upload,
  Trash2,
  RotateCcw,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { updateFactoryBrandingAction } from '@/app/workspace/admin/branding-actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

export interface FactoryBrandingData {
  id: string;
  name: string | null;
  logo_url: string | null;
  brand_primary_color: string | null;
  brand_bg_color: string | null;
  brand_bg_image_url: string | null;
}

interface BrandingSettingsFormProps {
  factory: FactoryBrandingData;
}

const DEFAULT_PRIMARY = '#84A282';
const DEFAULT_BG = '#FEFAF3';

export default function BrandingSettingsForm({
  factory,
}: BrandingSettingsFormProps) {
  const { t } = useWorkspaceLang();
  const b = t.branding;

  const [name, setName] = useState(factory.name || '');
  const [logoUrl, setLogoUrl] = useState<string | null>(factory.logo_url);
  const [primaryColor, setPrimaryColor] = useState(
    factory.brand_primary_color || DEFAULT_PRIMARY
  );
  const [bgColor, setBgColor] = useState(factory.brand_bg_color || DEFAULT_BG);
  const [bgImageUrl, setBgImageUrl] = useState<string | null>(
    factory.brand_bg_image_url
  );

  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingBg, setUploadingBg] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const uploadToStorage = async (file: File, folder: 'logo' | 'bg') => {
    const supabase = createClient();
    const ext = file.name.split('.').pop() || 'png';
    const filePath = `branding/${factory.id}/${folder}-${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from('order-images')
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      throw new Error(b.uploadError);
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('order-images').getPublicUrl(filePath);

    return publicUrl;
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setUploadingLogo(true);

    try {
      const url = await uploadToStorage(file, 'logo');
      setLogoUrl(url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : b.logoUploadError);
    } finally {
      setUploadingLogo(false);
      e.target.value = '';
    }
  };

  const handleBgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setUploadingBg(true);

    try {
      const url = await uploadToStorage(file, 'bg');
      setBgImageUrl(url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : b.bgUploadError);
    } finally {
      setUploadingBg(false);
      e.target.value = '';
    }
  };

  const handleResetColors = () => {
    setPrimaryColor(DEFAULT_PRIMARY);
    setBgColor(DEFAULT_BG);
    setBgImageUrl(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    startTransition(async () => {
      const res = await updateFactoryBrandingAction({
        name,
        logo_url: logoUrl,
        brand_primary_color: primaryColor,
        brand_bg_color: bgColor,
        brand_bg_image_url: bgImageUrl,
      });

      if (!res.success) {
        setErrorMsg(res.error || b.saveError);
        return;
      }

      setSuccessMsg(b.saveSuccess);
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {errorMsg && (
        <div className="rounded-xl bg-[#F6E2E9] px-4 py-3 text-sm font-bold text-[#1A1B1E]">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-[#84A282] bg-[#FEFAF3] px-4 py-3 text-sm font-bold text-[#84A282]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <section className="rounded-2xl border border-[#B8CFB3] bg-white p-5 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#B8CFB3]/50 pb-3">
          <Palette className="w-5 h-5 text-[#84A282]" />
          <div>
            <h2 className="text-lg font-bold text-[#1A1B1E]">{b.identityTitle}</h2>
            <p className="text-xs text-[#1A1B1E]/60">{b.identityDesc}</p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-[#1A1B1E]">
            {b.factoryNameLabel}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={b.factoryNamePlaceholder}
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-base text-[#1A1B1E] focus:outline-none focus:ring-2 focus:ring-[#84A282]"
          />
        </div>

        <div className="space-y-2.5">
          <label className="text-xs font-bold text-[#1A1B1E] block">
            {b.logoLabel}
          </label>

          <div className="flex flex-wrap items-center gap-4">
            {logoUrl ? (
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-[#B8CFB3] bg-[#FEFAF3] p-1.5">
                <img
                  src={logoUrl}
                  alt={b.logoAlt}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-dashed border-[#B8CFB3] bg-[#FEFAF3] text-[#1A1B1E]/40">
                <ImageIcon className="h-7 w-7" />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#84A282] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition">
                <Upload className="h-4 w-4" />
                <span>{uploadingLogo ? b.uploading : b.uploadLogo}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingLogo}
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>

              {logoUrl && (
                <button
                  type="button"
                  onClick={() => setLogoUrl(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2 text-xs font-bold text-[#1A1B1E]/70 hover:bg-[#F6E2E9] hover:text-[#1A1B1E] transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {b.deleteLogo}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#B8CFB3] bg-white p-5 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8CFB3]/50 pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#1A1B1E]">{b.customerPageTitle}</h2>
            <p className="text-xs text-[#1A1B1E]/60">{b.customerPageDesc}</p>
          </div>

          <button
            type="button"
            onClick={handleResetColors}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3 py-1.5 text-xs font-bold text-[#1A1B1E] hover:border-[#84A282] transition"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#84A282]" />
            {b.resetDefaults}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center justify-between rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] p-3.5">
            <div>
              <span className="text-xs font-bold text-[#1A1B1E] block">
                {b.primaryColorLabel}
              </span>
              <span dir="ltr" className="font-mono text-xs text-[#1A1B1E]/60">
                {primaryColor}
              </span>
            </div>
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="h-10 w-12 cursor-pointer rounded-lg border border-[#B8CFB3] bg-white p-0.5"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] p-3.5">
            <div>
              <span className="text-xs font-bold text-[#1A1B1E] block">
                {b.bgColorLabel}
              </span>
              <span dir="ltr" className="font-mono text-xs text-[#1A1B1E]/60">
                {bgColor}
              </span>
            </div>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-12 cursor-pointer rounded-lg border border-[#B8CFB3] bg-white p-0.5"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <label className="text-xs font-bold text-[#1A1B1E] block">
            {b.bgImageLabel}
          </label>

          <div className="flex flex-wrap items-center gap-4">
            {bgImageUrl ? (
              <div className="relative h-20 w-32 overflow-hidden rounded-xl border border-[#B8CFB3]">
                <img
                  src={bgImageUrl}
                  alt={b.bgImageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-20 w-32 items-center justify-center rounded-xl border border-dashed border-[#B8CFB3] bg-[#FEFAF3] text-xs font-bold text-[#1A1B1E]/40">
                {b.noImage}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 py-2 text-xs font-bold text-[#1A1B1E] hover:border-[#84A282] transition">
                <Upload className="h-4 w-4 text-[#84A282]" />
                <span>{uploadingBg ? b.uploading : b.uploadBgImage}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingBg}
                  onChange={handleBgUpload}
                  className="hidden"
                />
              </label>

              {bgImageUrl && (
                <button
                  type="button"
                  onClick={() => setBgImageUrl(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2 text-xs font-bold text-[#1A1B1E]/70 hover:bg-[#F6E2E9] hover:text-[#1A1B1E] transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {b.removeBgImage}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={isPending || uploadingLogo || uploadingBg}
        className="w-full sm:w-auto rounded-xl bg-[#84A282] px-8 py-3 text-sm font-black text-white shadow-sm hover:opacity-90 disabled:opacity-50 transition"
      >
        {isPending ? t.common.saving : b.saveBtn}
      </button>
    </form>
  );
}