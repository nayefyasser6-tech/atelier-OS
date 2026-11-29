'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Play, ShieldCheck, RotateCcw } from 'lucide-react';
import {
  performProductionAction,
  type ProductionActionType,
} from '@/app/workspace/production/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

interface OrderProductionActionsProps {
  orderId: string;
  status: string;
  role: string;
  canFinalQc: boolean;
  embellishedBy: string | null;
  reworkEmbellishedBy: string | null;
  isFittingRework: boolean;
  fromSection?: string;
}

export default function OrderProductionActions({
  orderId,
  status,
  role,
  canFinalQc,
  embellishedBy,
  reworkEmbellishedBy,
  isFittingRework,
  fromSection,
}: OrderProductionActionsProps) {
  const router = useRouter();
  const { t } = useWorkspaceLang();
  const pa = t.productionActions;

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isTailorView = role === 'tailor' || (role === 'admin' && fromSection === 'tailor');
  const isEmbellishmentView =
    role === 'embellisher' || (role === 'admin' && fromSection === 'embellishment');
  const canSendRework =
    (role === 'admin' || role === 'sales') &&
    !isFittingRework &&
    ['ready', 'delivered'].includes(status);

  let buttonConfig: {
    action: ProductionActionType;
    label: string;
    icon: 'play' | 'check' | 'shield';
    redirectTo?: string;
  } | null = null;

  if (status === 'cut_done' && (isTailorView || role === 'admin')) {
    buttonConfig = { action: 'start_sewing', label: pa.startSewing, icon: 'play' };
  } else if (status === 'sewing' && (isTailorView || role === 'admin')) {
    buttonConfig = {
      action: 'finish_sewing',
      label: pa.finishSewing,
      icon: 'check',
      redirectTo: '/workspace/tailor',
    };
  } else if (status === 'embellishment' && (isEmbellishmentView || role === 'admin')) {
    const hasStartedEmbellishment = isFittingRework
      ? Boolean(reworkEmbellishedBy)
      : Boolean(embellishedBy);

    if (!hasStartedEmbellishment) {
      buttonConfig = {
        action: 'start_embellishment',
        label: pa.startEmbellishment,
        icon: 'play',
      };
    } else {
      buttonConfig = {
        action: 'finish_embellishment',
        label: pa.finishEmbellishment,
        icon: 'check',
        redirectTo: '/workspace/embellishment',
      };
    }
  } else if (
    status === 'final_qc' &&
    (role === 'admin' || (role === 'embellisher' && canFinalQc))
  ) {
    buttonConfig = {
      action: 'pass_final_qc',
      label: pa.passFinalQc,
      icon: 'shield',
      redirectTo: '/workspace/embellishment',
    };
  }

  if (!buttonConfig && !canSendRework) return null;

  const runAction = (action: ProductionActionType, redirectTo?: string) => {
    setErrorMsg(null);
    startTransition(async () => {
      const res = await performProductionAction({ orderId, action });
      if (!res.success) {
        setErrorMsg(res.error || pa.actionFailed);
        return;
      }
      if (redirectTo) {
        router.push(redirectTo);
        router.refresh();
      } else {
        router.refresh();
      }
    });
  };

  return (
    <div className="space-y-3 rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
      {errorMsg && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
          {errorMsg}
        </p>
      )}

      {buttonConfig && (
        <button
          type="button"
          disabled={isPending}
          onClick={() => runAction(buttonConfig!.action, buttonConfig!.redirectTo)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#84A282] px-5 py-3.5 text-sm font-black text-white transition-colors hover:bg-[#718e6f] disabled:opacity-50 sm:text-base"
        >
          {buttonConfig.icon === 'play' && <Play className="h-4 w-4" />}
          {buttonConfig.icon === 'check' && <CheckCircle2 className="h-4 w-4" />}
          {buttonConfig.icon === 'shield' && <ShieldCheck className="h-4 w-4" />}
          <span>{isPending ? pa.updating : buttonConfig.label}</span>
        </button>
      )}

      {canSendRework && (
        <button
          type="button"
          disabled={isPending}
          onClick={() => runAction('send_to_fitting_rework', '/workspace')}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-300 bg-[#F6E2E9] px-5 py-3 text-sm font-black text-rose-900 transition-colors hover:bg-rose-200/70 disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{pa.sendRework}</span>
        </button>
      )}
    </div>
  );
}