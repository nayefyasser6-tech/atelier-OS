import { redirect } from "next/navigation";
import { Scissors } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import CutterBoard, { CutterOrderItem } from "@/components/cutter/CutterBoard";
import { getWorkspaceDict } from "@/lib/i18n/workspace";

export default async function CutterPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("users")
    .select("role, factory_id, factories(language)")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/login");
  if (profile.role !== "admin" && profile.role !== "cutter")
    redirect("/workspace");

  const factoryObj = Array.isArray(profile.factories)
    ? profile.factories[0]
    : profile.factories;
  const t = getWorkspaceDict(factoryObj?.language);

  const { data: ordersData } = await supabase
    .from("orders")
    .select(
      "id, customer_name, model_name, status, delivery_date, first_fitting_date, created_at",
    )
    .eq("factory_id", profile.factory_id)
    .neq("status", "pending")
    .order("delivery_date", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });

  const orders: CutterOrderItem[] = (ordersData ?? []).map((order) => ({
    ...order,
    status: order.status === "cutting" ? "cutting" : "cut_done",
  }));

  return (
    <main className="min-h-screen w-full bg-[#FEFAF3] px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B8CFB3] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#84A282] text-white shadow-sm">
              <Scissors className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-black text-neutral-900 sm:text-2xl">
                {t.boards.cutterTitle}
              </h1>
              <p className="text-xs font-medium text-neutral-600 sm:text-sm">
                {t.boards.cutterDesc}
              </p>
            </div>
          </div>
        </header>

        <CutterBoard initialOrders={orders} />
      </div>
    </main>
  );
}
