import "server-only";

import { redirect } from "next/navigation";

import type { Business, Owner } from "@/app/generated/prisma/client";
import { ensureOwnerFromSession } from "@/lib/owner";
import { prisma } from "@/lib/prisma";

export async function getCurrentOwner(): Promise<Owner> {
  return ensureOwnerFromSession();
}

export async function getCurrentBusiness(
  ownerId?: string,
): Promise<Business | null> {
  const resolvedOwnerId = ownerId ?? (await getCurrentOwner()).id;

  return prisma.business.findUnique({
    where: { ownerId: resolvedOwnerId },
  });
}

export async function requireOwner(): Promise<Owner> {
  return getCurrentOwner();
}

export async function requireBusiness(): Promise<Business> {
  const owner = await requireOwner();
  const business = await getCurrentBusiness(owner.id);

  if (!business) {
    redirect("/onboarding");
  }

  return business;
}
