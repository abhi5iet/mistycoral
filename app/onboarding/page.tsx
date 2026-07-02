import { redirect } from "next/navigation";

import { OnboardingForm } from "@/app/onboarding/onboarding-form";
import { getCurrentBusiness, requireOwner } from "@/lib/tenant";

export default async function OnboardingPage() {
  const owner = await requireOwner();
  const business = await getCurrentBusiness(owner.id);

  if (business) {
    redirect("/dashboard");
  }

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <OnboardingForm />
    </main>
  );
}
