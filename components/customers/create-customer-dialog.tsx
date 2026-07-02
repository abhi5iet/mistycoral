"use client";

import { useActionState, useState } from "react";
import { toast } from "sonner";

import {
  createCustomer,
  type CustomerActionState,
} from "@/app/dashboard/customers/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: CustomerActionState = {};

export function CreateCustomerDialog() {
  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [, formAction, pending] = useActionState(
    async (prev: CustomerActionState, formData: FormData) => {
      const result = await createCustomer(prev, formData);

      if (result.success) {
        toast.success("Customer created");
        setOpen(false);
        setFormKey((current) => current + 1);
      } else if (result.error) {
        toast.error(result.error);
      }

      return result;
    },
    initialState,
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>Add customer</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add customer</DialogTitle>
          <DialogDescription>
            At least one contact method (email or phone) is required.
          </DialogDescription>
        </DialogHeader>
        <form key={formKey} action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="customer-name">Name</Label>
            <Input id="customer-name" name="name" required disabled={pending} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="customer-email">Email</Label>
            <Input
              id="customer-email"
              name="email"
              type="email"
              disabled={pending}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="customer-phone">Phone</Label>
            <Input id="customer-phone" name="phone" disabled={pending} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="customer-address">Address</Label>
            <Input id="customer-address" name="address" disabled={pending} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-city">City</Label>
              <Input id="customer-city" name="city" disabled={pending} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-state">State</Label>
              <Input id="customer-state" name="state" disabled={pending} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-zip">ZIP</Label>
              <Input id="customer-zip" name="zip" disabled={pending} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-country">Country</Label>
              <Input id="customer-country" name="country" disabled={pending} />
            </div>
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : "Create customer"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
