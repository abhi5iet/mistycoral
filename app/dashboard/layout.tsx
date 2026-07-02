import { DashboardShell } from "@/components/dashboard-shell";
import { requireBusiness } from "@/lib/tenant";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const business = await requireBusiness();

  return (
    <DashboardShell
      businessName={business.name}
      businessModel={business.businessModel}
    >
      {children}
    </DashboardShell>
  );
}
