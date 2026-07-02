"use client";

import { useTransition } from "react";
import { MoreHorizontalIcon } from "lucide-react";
import { toast } from "sonner";

import { softDeleteCustomer } from "@/app/dashboard/customers/actions";
import type { CustomerListItem } from "@/lib/customers";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type CustomerTableProps = {
  customers: CustomerListItem[];
};

export function CustomerTable({ customers }: CustomerTableProps) {
  const [pending, startTransition] = useTransition();

  function handleDelete(customerId: string, customerName: string) {
    startTransition(async () => {
      const result = await softDeleteCustomer(customerId);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success(`Archived ${customerName}`);
    });
  }

  if (customers.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
        No customers yet. Add your first customer to get started.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Added</TableHead>
          <TableHead className="w-12" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer) => (
          <TableRow key={customer.id}>
            <TableCell className="font-medium">{customer.name}</TableCell>
            <TableCell>{customer.email ?? "—"}</TableCell>
            <TableCell>{customer.phone ?? "—"}</TableCell>
            <TableCell>
              {new Date(customer.createdAt).toLocaleDateString(undefined, {
                dateStyle: "medium",
              })}
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      disabled={pending}
                      aria-label={`Actions for ${customer.name}`}
                    />
                  }
                >
                  <MoreHorizontalIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => handleDelete(customer.id, customer.name)}
                  >
                    Archive customer
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
