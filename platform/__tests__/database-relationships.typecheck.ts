import type { QueryData, SupabaseClient } from "@supabase/supabase-js";
import { expectTypeOf } from "vitest";
import type { Database, Payment, Subscription, Task } from "@/lib/types";

// Checked by tsc, never invoked: no credentials, requests or database writes.
export function checkClientRelationships(client: SupabaseClient<Database>) {
  const payments = client.from("payments").select("*, clients(name)");
  const subscriptions = client.from("subscriptions").select("*, clients(name)");
  const tasks = client.from("tasks").select("*, clients(name)");

  expectTypeOf<QueryData<typeof payments>[number]["clients"]>()
    .toEqualTypeOf<{ name: string }>();
  expectTypeOf<QueryData<typeof subscriptions>[number]["clients"]>()
    .toEqualTypeOf<{ name: string }>();
  expectTypeOf<QueryData<typeof tasks>[number]["clients"]>()
    .toEqualTypeOf<{ name: string }>();

  const plainPayments = client.from("payments").select("*");
  const plainSubscriptions = client.from("subscriptions").select("*");
  const plainTasks = client.from("tasks").select("*");

  expectTypeOf<QueryData<typeof plainPayments>>().toEqualTypeOf<Payment[]>();
  expectTypeOf<QueryData<typeof plainSubscriptions>>()
    .toEqualTypeOf<Subscription[]>();
  expectTypeOf<QueryData<typeof plainTasks>>().toEqualTypeOf<Task[]>();
}
