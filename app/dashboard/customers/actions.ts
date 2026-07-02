"use server";

import { revalidatePath } from "next/cache";

import { appendEvent } from "@/lib/events";
import { prisma } from "@/lib/prisma";
import { requireBusiness } from "@/lib/tenant";

export type CustomerActionState = {
  error?: string;
  success?: boolean;
};

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function normalizeOptional(value: FormDataEntryValue | null): string | null {
  const trimmed = String(value ?? "").trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function createCustomer(
  _prev: CustomerActionState,
  formData: FormData,
): Promise<CustomerActionState> {
  const business = await requireBusiness();

  const name = String(formData.get("name") ?? "").trim();
  const email = normalizeOptional(formData.get("email"));
  const phone = normalizeOptional(formData.get("phone"));

  if (!name) {
    return { error: "Customer name is required." };
  }

  if (!email && !phone) {
    return { error: "Provide at least an email or phone number." };
  }

  if (email) {
    const duplicateEmail = await prisma.customer.findFirst({
      where: {
        businessId: business.id,
        email: normalizeEmail(email),
        deletedAt: null,
      },
    });
    if (duplicateEmail) {
      return { error: "A customer with this email already exists." };
    }
  }

  if (phone) {
    const duplicatePhone = await prisma.customer.findFirst({
      where: {
        businessId: business.id,
        phone,
        deletedAt: null,
      },
    });
    if (duplicatePhone) {
      return { error: "A customer with this phone already exists." };
    }
  }

  await prisma.$transaction(async (tx) => {
    const customer = await tx.customer.create({
      data: {
        businessId: business.id,
        name,
        email: email ? normalizeEmail(email) : null,
        phone,
        address: normalizeOptional(formData.get("address")),
        city: normalizeOptional(formData.get("city")),
        state: normalizeOptional(formData.get("state")),
        zip: normalizeOptional(formData.get("zip")),
        country: normalizeOptional(formData.get("country")),
      },
    });

    await appendEvent(
      {
        businessId: business.id,
        entityType: "customer",
        entityId: customer.id,
        eventType: "customer.created",
        actorType: "owner",
        actorId: business.ownerId,
        payload: { name: customer.name },
      },
      tx,
    );
  });

  revalidatePath("/dashboard/customers");
  return { success: true };
}

export async function softDeleteCustomer(
  customerId: string,
): Promise<{ error?: string }> {
  const business = await requireBusiness();

  const customer = await prisma.customer.findFirst({
    where: {
      id: customerId,
      businessId: business.id,
      deletedAt: null,
    },
  });

  if (!customer) {
    return { error: "Customer not found." };
  }

  await prisma.$transaction(async (tx) => {
    await tx.customer.update({
      where: { id: customer.id },
      data: {
        deletedAt: new Date(),
        version: { increment: 1 },
      },
    });

    await appendEvent(
      {
        businessId: business.id,
        entityType: "customer",
        entityId: customer.id,
        eventType: "customer.deleted",
        actorType: "owner",
        actorId: business.ownerId,
      },
      tx,
    );
  });

  revalidatePath("/dashboard/customers");
  return {};
}
