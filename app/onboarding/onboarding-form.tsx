"use client";

import { useActionState, useState } from "react";

import { completeOnboarding, type OnboardingState } from "@/app/onboarding/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CURRENCIES } from "@/lib/currencies";
import { REPORTING_TIMEZONES } from "@/lib/timezones";

const initialState: OnboardingState = {};

export function OnboardingForm() {
  const [state, formAction, pending] = useActionState(
    completeOnboarding,
    initialState,
  );
  const [businessModel, setBusinessModel] = useState("");
  const [defaultCurrency, setDefaultCurrency] = useState("");
  const [reportingTimezone, setReportingTimezone] = useState("");

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Set up your business</CardTitle>
        <CardDescription>
          Tell us about your business to finish onboarding. Your business model
          cannot be changed later in MVP.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Business name</Label>
            <Input
              id="name"
              name="name"
              placeholder="Acme Co."
              required
              disabled={pending}
            />
          </div>

          <input type="hidden" name="businessModel" value={businessModel} />
          <div className="flex flex-col gap-2">
            <Label htmlFor="businessModel">Business model</Label>
            <Select
              value={businessModel}
              onValueChange={(value) => setBusinessModel(value ?? "")}
              disabled={pending}
            >
              <SelectTrigger id="businessModel" className="w-full">
                <SelectValue placeholder="Select model" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PRODUCT">Product business</SelectItem>
                <SelectItem value="SERVICE">Service business</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <input type="hidden" name="defaultCurrency" value={defaultCurrency} />
          <div className="flex flex-col gap-2">
            <Label htmlFor="defaultCurrency">Default currency</Label>
            <Select
              value={defaultCurrency}
              onValueChange={(value) => setDefaultCurrency(value ?? "")}
              disabled={pending}
            >
              <SelectTrigger id="defaultCurrency" className="w-full">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                {CURRENCIES.map((currency) => (
                  <SelectItem key={currency.code} value={currency.code}>
                    {currency.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <input
            type="hidden"
            name="reportingTimezone"
            value={reportingTimezone}
          />
          <div className="flex flex-col gap-2">
            <Label htmlFor="reportingTimezone">
              Reporting timezone (optional)
            </Label>
            <Select
              value={reportingTimezone}
              onValueChange={(value) => setReportingTimezone(value ?? "")}
              disabled={pending}
            >
              <SelectTrigger id="reportingTimezone" className="w-full">
                <SelectValue placeholder="UTC (default)" />
              </SelectTrigger>
              <SelectContent>
                {REPORTING_TIMEZONES.map((timezone) => (
                  <SelectItem
                    key={timezone.value || "default"}
                    value={timezone.value}
                  >
                    {timezone.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {state.error ? (
            <p className="text-sm text-destructive">{state.error}</p>
          ) : null}

          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Creating business…" : "Complete onboarding"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
