import "server-only";

import { prisma } from "@/lib/prisma";
import { requireBusiness } from "@/lib/tenant";

export type CustomerListItem = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  createdAt: string;
};

export async function listCustomers(cursor?: {
  createdAt: string;
  id: string;
}): Promise<{
  customers: CustomerListItem[];
  nextCursor: { createdAt: string; id: string } | null;
}> {
  const business = await requireBusiness();
  const limit = 25;

  const customers = await prisma.customer.findMany({
    where: {
      businessId: business.id,
      deletedAt: null,
      ...(cursor
        ? {
            OR: [
              { createdAt: { lt: new Date(cursor.createdAt) } },
              {
                createdAt: new Date(cursor.createdAt),
                id: { lt: cursor.id },
              },
            ],
          }
        : {}),
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: limit + 1,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      createdAt: true,
    },
  });

  const hasMore = customers.length > limit;
  const page = hasMore ? customers.slice(0, limit) : customers;
  const last = page.at(-1);

  return {
    customers: page.map((customer) => ({
      ...customer,
      createdAt: customer.createdAt.toISOString(),
    })),
    nextCursor:
      hasMore && last
        ? { createdAt: last.createdAt.toISOString(), id: last.id }
        : null,
  };
}
