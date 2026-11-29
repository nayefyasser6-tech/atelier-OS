'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { createOrderAction } from '@/app/workspace/orders/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';
import {
  User,
  Ruler,
  Image as ImageIcon,
  Upload,
  X,
  Loader2,
  Check,
  FileText,
} from 'lucide-react';

const GROUP_KEYS = [
  {
    groupKey: 'bodyChest' as const,
    fieldKeys: ['body_type', 'chest', 'under_chest', 'cup_length', 'cup_size'],
  },
  {
    groupKey: 'waistHips' as const,
    fieldKeys: ['waist', 'hips', 'waist_set', 'waist_to_floor', 'shoulder_to_floor'],
  },
  {
    groupKey: 'shoulderTop' as const,
    fieldKeys: ['shoulder_to_bust', 'shoulder_to_waist', 'shoulder_back', 'shoulder_front', 'neck_to_shoulder'],
  },
  {
    groupKey: 'sleeves' as const,
    fieldKeys: ['sleeve_length', 'inner_sleeve_length', 'bicep', 'elbow_width', 'wrist_width'],
  },
];

export default function NewOrderForm() {
  const router = useRouter();
  const supabase = createClient();
  const { t } = useWorkspaceLang();
  const f = t.newOrderForm;

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [modelName, setModelName] = useState('');
  const [firstFittingDate, setFirstFittingDate] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const [modelImages, setModelImages] = useState<string[]>([]);

  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMeasurementChange = (key: string, value: string) => {
    setMeasurements((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setError(null);

    try {
      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('order-images')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('order-images')
          .getPublicUrl(fileName);

        uploadedUrls.push(publicUrlData.publicUrl);
      }

      setModelImages((prev) => [...prev, ...uploadedUrls]);
    } catch (err) {
      console.error(err);
      setError(f.uploadError);
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const removeImage = (urlToRemove: string) => {
    setModelImages((prev) => prev.filter((url) => url !== urlToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const result = await createOrderAction({
      customer_name: customerName,
      customer_phone: customerPhone,
      model_name: modelName,
      first_fitting_date: firstFittingDate || undefined,
      delivery_date: deliveryDate,
      notes: notes || undefined,
      measurements,
      model_images: modelImages,
    });

    if (result?.error) {
      setError(result.error);
      setIsSubmitting(false);
      return;
    }

    router.push('/workspace');
    router.refresh();
  };

  const getFieldPlaceholder = (key: string) => {
    if (key === 'body_type') return f.bodyTypePlaceholder;
    if (key === 'cup_size') return f.cupSizePlaceholder;
    return f.cm;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-10">
      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-bold text-red-700">
          {error}
        </div>
      )}

      <section className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-2 border-b border-[#B8CFB3]/50 pb-3">
          <User className="h-5 w-5 text-[#84A282]" />
          <h2 className="text-lg font-black text-[#1A1B1E]">{f.customerSectionTitle}</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col justify-between">
            <label className="mb-1.5 block text-sm font-bold text-[#1A1B1E]">
              {f.customerNameLabel}
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={f.customerNamePlaceholder}
              className="h-12 w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 text-base font-medium outline-none focus:border-[#84A282] focus:ring-2 focus:ring-[#84A282]/20"
            />
          </div>

          <div className="flex flex-col justify-between">
            <label className="mb-1.5 block text-sm font-bold text-[#1A1B1E]">
              {f.phoneLabel}
            </label>
            <input
              type="tel"
              required
              dir="ltr"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="+90 5XX XXX XX XX"
              className="h-12 w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 text-start text-base font-medium outline-none focus:border-[#84A282] focus:ring-2 focus:ring-[#84A282]/20"
            />
          </div>

          <div className="flex flex-col justify-between sm:col-span-2 lg:col-span-1">
            <label className="mb-1.5 block text-sm font-bold text-[#1A1B1E]">
              {f.modelNameLabel}
            </label>
            <input
              type="text"
              required
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              placeholder={f.modelNamePlaceholder}
              className="h-12 w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 text-base font-medium outline-none focus:border-[#84A282] focus:ring-2 focus:ring-[#84A282]/20"
            />
          </div>

          <div className="flex flex-col justify-between">
            <label className="mb-1.5 block text-sm font-bold text-[#1A1B1E]">
              {f.firstFittingLabel}
            </label>
            <input
              type="date"
              value={firstFittingDate}
              onChange={(e) => setFirstFittingDate(e.target.value)}
              className="h-12 w-full appearance-none rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 text-base font-medium outline-none focus:border-[#84A282] focus:ring-2 focus:ring-[#84A282]/20"
            />
          </div>

          <div className="flex flex-col justify-between">
            <label className="mb-1.5 block text-sm font-bold text-[#1A1B1E]">
              {f.deliveryDateLabel}
            </label>
            <input
              type="date"
              required
              value={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="h-12 w-full appearance-none rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 text-base font-medium outline-none focus:border-[#84A282] focus:ring-2 focus:ring-[#84A282]/20"
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-2 border-b border-[#B8CFB3]/50 pb-3">
          <Ruler className="h-5 w-5 text-[#84A282]" />
          <h2 className="text-lg font-black text-[#1A1B1E]">{f.measurementsTitle}</h2>
        </div>

        <div className="space-y-5">
          {GROUP_KEYS.map((group) => (
            <div
              key={group.groupKey}
              className="rounded-xl border border-[#B8CFB3]/60 bg-[#FEFAF3]/60 p-4"
            >
              <h3 className="mb-4 inline-block rounded-lg bg-[#F6E2E9] px-3 py-1 text-sm font-black text-[#1A1B1E]">
                {f.groups[group.groupKey]}
              </h3>

              <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-5">
                {group.fieldKeys.map((fieldKey) => (
                  <div key={fieldKey} className="flex flex-col justify-between">
                    <label className="mb-1.5 block text-xs font-bold leading-snug text-[#1A1B1E] sm:text-sm">
                      {f.fields[fieldKey] || fieldKey}
                    </label>
                    <input
                      type="text"
                      value={measurements[fieldKey] || ''}
                      onChange={(e) => handleMeasurementChange(fieldKey, e.target.value)}
                      placeholder={getFieldPlaceholder(fieldKey)}
                      className="h-11 w-full rounded-xl border border-[#B8CFB3] bg-white px-3 text-base font-bold text-[#1A1B1E] outline-none focus:border-[#84A282] focus:ring-2 focus:ring-[#84A282]/20"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-2 border-b border-[#B8CFB3]/50 pb-3">
            <ImageIcon className="h-5 w-5 text-[#84A282]" />
            <h2 className="text-lg font-black text-[#1A1B1E]">{f.imagesTitle}</h2>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#B8CFB3] bg-[#FEFAF3] p-6 transition hover:border-[#84A282]">
            {isUploading ? (
              <Loader2 className="h-8 w-8 animate-spin text-[#84A282]" />
            ) : (
              <Upload className="h-8 w-8 text-[#84A282]" />
            )}
            <span className="mt-2 text-sm font-bold text-[#1A1B1E]">
              {isUploading ? f.uploading : f.uploadPrompt}
            </span>
            <span className="mt-1 text-xs text-gray-500">{f.uploadMultiHint}</span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={isUploading}
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>

          {modelImages.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {modelImages.map((url, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-[#B8CFB3]"
                >
                  <img
                    src={url}
                    alt={`Model ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(url)}
                    className="absolute end-1.5 top-1.5 rounded-full bg-[#1A1B1E]/80 p-1 text-white transition hover:bg-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center gap-2 border-b border-[#B8CFB3]/50 pb-3">
            <FileText className="h-5 w-5 text-[#84A282]" />
            <h2 className="text-lg font-black text-[#1A1B1E]">{f.notesTitle}</h2>
          </div>

          <textarea
            rows={6}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={f.notesPlaceholder}
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] p-4 text-base font-medium outline-none focus:border-[#84A282] focus:ring-2 focus:ring-[#84A282]/20"
          />
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting || isUploading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#84A282] px-8 py-4 text-base font-black text-white shadow-sm transition hover:bg-[#728f70] disabled:opacity-50 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {f.savingOrder}
            </>
          ) : (
            <>
              <Check className="h-5 w-5" />
              {f.saveOrderBtn}
            </>
          )}
        </button>
      </div>
    </form>
  );
}