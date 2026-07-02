"use server";

import { redirect } from "next/navigation";

import { BusinessModel } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireOwner } from "@/lib/tenant";

export type OnboardingState = {
  error?: string;
};

export async function completeOnboarding(
  _prev: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const owner = await requireOwner();

  const existing = await prisma.business.findUnique({
    where: { ownerId: owner.id },
  });
  if (existing) {
    redirect("/dashboard");
  }

  const name = String(formData.get("name") ?? "").trim();
  const businessModel = String(formData.get("businessModel") ?? "");
  const defaultCurrency = String(formData.get("defaultCurrency") ?? "").trim();
  const reportingTimezone = String(
    formData.get("reportingTimezone") ?? "",
  ).trim();

  if (!name) {
    return { error: "Business name is required." };
  }

  if (businessModel !== "PRODUCT" && businessModel !== "SERVICE") {
    return { error: "Select a business model." };
  }

  if (!defaultCurrency) {
    return { error: "Default currency is required." };
  }

  await prisma.business.create({
    data: {
      ownerId: owner.id,
      name,
      businessModel: businessModel as BusinessModel,
      defaultCurrency,
      reportingTimezone:
        !reportingTimezone || reportingTimezone === "none"
          ? null
          : reportingTimezone,
    },
  });

  redirect("/dashboard");
}
