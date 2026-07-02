import Link from "next/link";

import { listCustomers } from "@/lib/customers";
import { CreateCustomerDialog } from "@/components/customers/create-customer-dialog";
import { CustomerTable } from "@/components/customers/customer-table";
import { Button } from "@/components/ui/button";

type CustomersPageProps = {
  searchParams: Promise<{ cursor?: string }>;
};

export default async function CustomersPage({ searchParams }: CustomersPageProps) {
  const params = await searchParams;
  let cursor: { createdAt: string; id: string } | undefined;

  if (params.cursor) {
    try {
      cursor = JSON.parse(decodeURIComponent(params.cursor)) as {
        createdAt: string;
        id: string;
      };
    } catch {
      cursor = undefined;
    }
  }

  const { customers, nextCursor } = await listCustomers(cursor);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
          <p className="text-sm text-muted-foreground">
            Active customers for your business. Archived customers are hidden.
          </p>
        </div>
        <CreateCustomerDialog />
      </div>

      <CustomerTable customers={customers} />

      {nextCursor ? (
        <div className="flex justify-center">
          <Button
            variant="outline"
            render={
              <Link
                href={`/dashboard/customers?cursor=${encodeURIComponent(JSON.stringify(nextCursor))}`}
              />
            }
          >
            Load more
          </Button>
        </div>
      ) : null}
    </div>
  );
}
