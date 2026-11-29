interface OrderProgressDotsProps {
  status: string;
  isFittingRework?: boolean;
}

export default function OrderProgressDots({
  status,
  isFittingRework = false,
}: OrderProgressDotsProps) {
  const cutDone =
    isFittingRework ||
    ['cut_done', 'sewing', 'embellishment', 'final_qc', 'ready', 'delivered'].includes(
      status
    );

  const sewnDone =
    isFittingRework ||
    ['embellishment', 'final_qc', 'ready', 'delivered'].includes(status);

  const embellishedDone =
    isFittingRework || ['final_qc', 'ready', 'delivered'].includes(status);

  const qcDone = ['ready', 'delivered'].includes(status);
  const allDone = ['ready', 'delivered'].includes(status);

  if (!cutDone) return null;

  return (
    <div className="inline-flex items-center gap-1.5" aria-label="مراحل الإنجاز">
      {cutDone && <span title="تم القص" className="h-2.5 w-2.5 rounded-full bg-[#84A282]" />}
      {sewnDone && <span title="تم الخياطة" className="h-2.5 w-2.5 rounded-full bg-sky-500" />}
      {embellishedDone && (
        <span title="تم التزيين" className="h-2.5 w-2.5 rounded-full bg-amber-400" />
      )}
      {qcDone && (
        <span title="تم الفحص الأخير" className="h-2.5 w-2.5 rounded-full bg-violet-500" />
      )}
      {allDone && (
        <span title="منتهي وجاهز للتسليم" className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
      )}
    </div>
  );
}