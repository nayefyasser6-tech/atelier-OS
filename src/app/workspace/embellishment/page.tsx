import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import EmbellishmentBoard, {
  type EmbellishmentOrder,
} from "@/components/embellishment/EmbellishmentBoard";
import { getWorkspaceDict } from "@/lib/i18n/workspace";

export default async function EmbellishmentPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("users")
    .select("factory_id, role, full_name, can_final_qc, factories(language)")
    .eq("id", user.id)
    .single();

  if (!profile?.factory_id) redirect("/workspace");
  if (profile.role !== "admin" && profile.role !== "embellisher")
    redirect("/workspace");

  const factoryObj = Array.isArray(profile.factories)
    ? profile.factories[0]
    : profile.factories;
  const t = getWorkspaceDict(factoryObj?.language);

  const { data: allOrders } = await supabase
    .from("orders")
    .select(
      "id, customer_name, model_name, status, delivery_date, sewn_by, embellished_by, qc_checked_by, is_fitting_rework",
    )
    .eq("factory_id", profile.factory_id)
    .order("is_fitting_rework", { ascending: false })
    .order("delivery_date", { ascending: true, nullsFirst: false });

  const orders = (allOrders ?? []) as EmbellishmentOrder[];
  const workerName = (profile.full_name || "").trim();

  const activeOrders = orders.filter((o) =>
    ["embellishment", "final_qc"].includes(o.status),
  );
  const historyOrders = orders.filter((o) => {
    const hasWork = Boolean(o.embellished_by || o.qc_checked_by);
    if (!hasWork) return false;
    if (profile.role === "admin") return true;
    return (
      o.embellished_by?.trim() === workerName ||
      o.qc_checked_by?.trim() === workerName
    );
  });

  const canFinalQc =
    profile.role === "admin" ||
    (profile.role === "embellisher" && Boolean(profile.can_final_qc));

  return (
    <main className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 lg:px-8">
      <div className="mb-5">
        <h1 className="text-2xl font-black text-neutral-900">
          {t.boards.embellishmentTitle}
        </h1>
        <p className="mt-1 text-sm font-medium text-neutral-600">
          {t.boards.embellishmentDesc}
        </p>
      </div>

      <EmbellishmentBoard
        activeOrders={activeOrders}
        historyOrders={historyOrders}
        canFinalQc={canFinalQc}
      />
    </main>
  );
}
