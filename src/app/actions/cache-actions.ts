"use server";

import { revalidatePath } from "next/cache";

export async function revalidateCacheAction() {
  revalidatePath("/features/cache-components");
}
