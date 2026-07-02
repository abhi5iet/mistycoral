import Link from "next/link";
import { auth } from "@clerk/nextjs/server";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function Home() {
  const { userId } = await auth();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 p-8">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Mistycoral</h1>
        <p className="mt-2 text-muted-foreground">
          Seller back-office for product and service businesses. Manage
          customers, catalog, orders, and subscriptions in one place.
        </p>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Get started</CardTitle>
          <CardDescription>
            {userId
              ? "Continue to your dashboard or complete business onboarding."
              : "Sign in or create an account to set up your business."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {userId ? (
            <>
              <Button render={<Link href="/dashboard" />}>Go to dashboard</Button>
              <Button variant="outline" render={<Link href="/onboarding" />}>
                Complete onboarding
              </Button>
            </>
          ) : (
            <>
              <Button render={<Link href="/sign-in" />}>Sign in</Button>
              <Button variant="outline" render={<Link href="/sign-up" />}>
                Create account
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
