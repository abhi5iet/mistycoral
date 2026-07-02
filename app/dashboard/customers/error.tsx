"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function CustomersError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
      <h2 className="text-lg font-semibold">Failed to load customers</h2>
      <p className="text-sm text-muted-foreground max-w-sm">
        There was a problem fetching your customers. Please try again.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
