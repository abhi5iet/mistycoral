import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireBusiness } from "@/lib/tenant";

export default async function DashboardPage() {
  const business = await requireBusiness();
  const isProduct = business.businessModel === "PRODUCT";

  const summaryCards = isProduct
    ? [
        { title: "Orders today", value: "—" },
        { title: "Revenue today", value: "—" },
        { title: "Low stock items", value: "0" },
        { title: "Active products", value: "0" },
      ]
    : [
        { title: "Active subscriptions", value: "0" },
        { title: "Renewals this week", value: "—" },
        { title: "MRR", value: "—" },
        { title: "Active services", value: "0" },
      ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome, {business.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isProduct ? "Product" : "Service"} business · {business.defaultCurrency}
          {business.reportingTimezone
            ? ` · ${business.reportingTimezone}`
            : " · UTC reporting"}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="pb-2">
              <CardDescription>{card.title}</CardDescription>
              <CardTitle className="text-3xl tabular-nums">{card.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Metrics arrive in week 2+
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
