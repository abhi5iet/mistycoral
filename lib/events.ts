import "server-only";

import type { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";

type AppendEventInput = {
  businessId: string;
  entityType: string;
  entityId: string;
  eventType: string;
  actorType: "owner" | "system";
  actorId: string;
  payload?: Prisma.InputJsonValue;
};

type PrismaTx = Prisma.TransactionClient;

export async function appendEvent(
  input: AppendEventInput,
  tx: PrismaTx = prisma,
) {
  return tx.eventLog.create({
    data: {
      businessId: input.businessId,
      entityType: input.entityType,
      entityId: input.entityId,
      eventType: input.eventType,
      actorType: input.actorType,
      actorId: input.actorId,
      payload: input.payload,
    },
  });
}
