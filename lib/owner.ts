import "server-only";

import { redirect } from "next/navigation";

import { currentUser } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function ensureOwnerFromSession() {
  const user = await currentUser();
  if (!user) {
    redirect("/sign-in");
  }

  const email = user.primaryEmailAddress?.emailAddress;
  if (!email) {
    throw new Error("Owner email is required");
  }

  const normalizedEmail = normalizeEmail(email);

  return prisma.owner.upsert({
    where: { clerkUserId: user.id },
    create: {
      clerkUserId: user.id,
      email: normalizedEmail,
      name: user.fullName ?? undefined,
    },
    update: {
      email: normalizedEmail,
      name: user.fullName ?? undefined,
    },
  });
}
