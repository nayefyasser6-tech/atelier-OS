'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Calendar,
  ChevronDown,
  ClipboardList,
  FileText,
  Loader2,
  Pencil,
  Scissors,
  Sparkles,
  Upload,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import {
  updateOrderImagesAction,
  updateOrderNotesAction,
} from '@/app/workspace/orders/[id]/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';
import ImageGalleryLightbox from './ImageGalleryLightbox';

interface MeasurementItem {
  key: string;
  label: string;
  value: string;
}

interface OrderBasicAccordionProps {
  orderId: string;
  canEdit: boolean;
  measurements: MeasurementItem[];
  deliveryDate: string | null;
  firstFittingDate: string | null;
  modelName: string | null;
  notes: string | null;
  modelImages: string[];
}

export default function OrderBasicAccordion({
  orderId,
  canEdit,
  measurements,
  deliveryDate,
  firstFittingDate,
  modelName,
  notes,
  modelImages,
}: OrderBasicAccordionProps) {
  const { t } = useWorkspaceLang();
  const a = t.orderBasicAccordion;

  const [isOpen, setIsOpen] = useState(false);
  const [images, setImages] = useState<string[]>(modelImages);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [currentNotes, setCurrentNotes] = useState(notes || '');
  const [draftNotes, setDraftNotes] = useState(notes || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [notesError, setNotesError] = useState<string | null>(null);

  const formatLatinDate = (dateStr: string | null) => {
    if (!dateStr) return t.common.unspecified;
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleSaveNotes = async (e: FormEvent) => {
    e.preventDefault();
    setNotesError(null);
    setIsSavingNotes(true);

    const res = await updateOrderNotesAction(orderId, draftNotes);
    setIsSavingNotes(false);

    if (!res.success) {
      setNotesError(res.error);
      return;
    }

    setCurrentNotes(draftNotes.trim());
    setIsEditingNotes(false);
  };

  const handleAddOrderImages = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadError(null);
    setIsUploading(true);

    try {
      const supabase = createClient();
      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop() || 'jpg';
        const fileName = `models/${orderId}/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${fileExt}`;

        const { error: uploadErr } = await supabase.storage
          .from('order-images')
          .upload(fileName, file, { cacheControl: '3600', upsert: false });

        if (uploadErr) throw new Error(t.fittingCard.uploadFailed(file.name));

        const {
          data: { publicUrl },
        } = supabase.storage.from('order-images').getPublicUrl(fileName);

        uploadedUrls.push(publicUrl);
      }

      const updatedList = [...images, ...uploadedUrls];
      const res = await updateOrderImagesAction(orderId, updatedList);
      if (!res.success) {
        setUploadError(res.error);
      } else {
        setImages(updatedList);
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : t.fittingCard.uploadErrorGeneric
      );
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteOrderImage = async (indexToRemove: number) => {
    setUploadError(null);
    const updatedList = images.filter((_, idx) => idx !== indexToRemove);
    const res = await updateOrderImagesAction(orderId, updatedList);
    if (!res.success) {
      setUploadError(res.error);
    } else {
      setImages(updatedList);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#84A282] bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3.5 text-start transition hover:bg-[#FEFAF3] sm:px-6 sm:py-4"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-black text-[#1A1B1E] sm:text-lg">
            <ClipboardList className="h-5 w-5 shrink-0 text-[#84A282]" />
            <span className="truncate">{a.title}</span>
          </span>
        </div>

        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#84A282] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="space-y-5 border-t border-[#B8CFB3]/60 bg-white px-3.5 py-4 sm:px-6 sm:py-5">
          <div>
            {measurements.length === 0 ? (
              <p className="text-sm text-[#1A1B1E]/60">{a.noMeasurements}</p>
            ) : (
              <div className="divide-y divide-[#B8CFB3]/40 rounded-xl border border-[#B8CFB3]/70 bg-[#FEFAF3]/40">
                {measurements.map((item, idx) => (
                  <div
                    key={item.key}
                    className={`flex flex-wrap items-baseline gap-2 px-3.5 py-2.5 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#FEFAF3]/70'
                    }`}
                  >
                    <span className="text-sm font-black text-[#1A1B1E] sm:text-base">
                      {t.newOrderForm.fields[item.key] || item.label}
                    </span>
                    <span className="text-sm font-bold text-[#84A282]">=</span>
                    <span
                      dir="ltr"
                      className="text-sm font-semibold text-[#1A1B1E]/90 sm:text-base"
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {modelName && (
            <div className="flex flex-wrap items-center gap-2 border-t border-[#B8CFB3]/50 pt-4">
              <Scissors className="h-4 w-4 shrink-0 text-[#84A282]" />
              <span className="text-sm font-black text-[#1A1B1E]">
                {a.modelNameLabel}
              </span>
              <span className="text-sm font-semibold text-[#1A1B1E]/90 sm:text-base">
                {modelName}
              </span>
            </div>
          )}

          {(currentNotes || canEdit) && (
            <div className="rounded-xl border border-[#B8CFB3]/60 bg-[#FEFAF3] p-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#84A282]">
                  <FileText className="h-4 w-4" />
                  <span>{a.notesTitle}</span>
                </div>

                {canEdit && !isEditingNotes && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftNotes(currentNotes);
                      setNotesError(null);
                      setIsEditingNotes(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#B8CFB3] bg-white px-2.5 py-1 text-xs font-bold text-[#1A1B1E] transition hover:border-[#84A282]"
                  >
                    <Pencil className="h-3 w-3 text-[#84A282]" />
                    <span>{currentNotes ? a.editNotes : a.addNote}</span>
                  </button>
                )}
              </div>

              {notesError && (
                <p className="mb-2 text-xs font-bold text-red-600">{notesError}</p>
              )}

              {isEditingNotes ? (
                <form onSubmit={handleSaveNotes} className="space-y-2.5">
                  <textarea
                    rows={3}
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                    placeholder={a.notesPlaceholder}
                    className="w-full rounded-xl border border-[#B8CFB3] bg-white p-3 text-base text-[#1A1B1E] focus:border-[#84A282] focus:outline-none"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={isSavingNotes}
                      onClick={() => {
                        setIsEditingNotes(false);
                        setNotesError(null);
                      }}
                      className="rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1A1B1E]"
                    >
                      {t.common.cancel}
                    </button>
                    <button
                      type="submit"
                      disabled={isSavingNotes}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#84A282] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#739171] disabled:opacity-60"
                    >
                      {isSavingNotes && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      <span>{a.saveNotes}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <p className="whitespace-pre-line text-sm leading-relaxed text-[#1A1B1E]">
                  {currentNotes || a.noNotes}
                </p>
              )}
            </div>
          )}

          {(images.length > 0 || canEdit) && (
            <div className="space-y-3 border-t border-[#B8CFB3]/50 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#1A1B1E]">
                  <Sparkles className="h-4 w-4 text-[#84A282]" />
                  <span>{a.modelImagesTitle}</span>
                </div>

                {canEdit && (
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#84A282] bg-[#FEFAF3] px-3 py-1.5 text-xs font-bold text-[#1A1B1E] transition hover:bg-[#84A282] hover:text-white">
                    {isUploading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>{t.branding.uploading}</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-3.5 w-3.5" />
                        <span>{a.addImages}</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={isUploading}
                      onChange={handleAddOrderImages}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {uploadError && (
                <p className="text-xs font-bold text-red-600">{uploadError}</p>
              )}

              {images.length > 0 && (
                <ImageGalleryLightbox
                  images={images}
                  altPrefix={a.modelImageAlt}
                  onDelete={canEdit ? handleDeleteOrderImage : undefined}
                />
              )}
            </div>
          )}

          <div className="space-y-2 border-t border-[#B8CFB3]/60 pt-4">
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#F6E2E9]/40 px-3.5 py-2.5">
              <Calendar className="h-4 w-4 shrink-0 text-[#84A282]" />
              <span className="text-sm font-black text-[#1A1B1E]">
                {a.deliveryDateLabel}
              </span>
              <span dir="ltr" className="text-sm font-semibold text-[#1A1B1E]/90">
                {formatLatinDate(deliveryDate)}
              </span>
            </div>

            {firstFittingDate && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#B8CFB3]/50 bg-[#FEFAF3] px-3.5 py-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[#84A282]" />
                <span className="text-sm font-black text-[#1A1B1E]">
                  {a.firstFittingLabel}
                </span>
                <span dir="ltr" className="text-sm font-semibold text-[#1A1B1E]/90">
                  {formatLatinDate(firstFittingDate)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}