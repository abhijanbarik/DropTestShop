/**
 * CJ → Supabase Product Sync Utility
 *
 * Server-only utility for bulk-importing CJ products into Supabase.
 * Called from a Next.js Route Handler or Supabase Edge Function.
 *
 * Usage: POST /api/admin/sync-products (protected route)
 *
 * Pipeline:
 *   1. Authenticate with CJ API
 *   2. Fetch paginated product list: GET /v1/product/list
 *   3. adaptCJProduct() each result → internal Product type
 *   4. Upsert into Supabase products table (on conflict: externalId → update)
 *   5. Return { synced, failed, errors }
 */

export interface SyncResult {
  synced: number;
  failed: number;
  errors: string[];
}

export async function syncCJProductsToSupabase(
  categoryId?: string
): Promise<SyncResult> {
  // TODO: Implement when both CJ and Supabase credentials are available
  //
  // const cjProvider = new CJDropshippingProvider();
  // const products = await cjProvider.getProducts({ category: categoryId, limit: 100 });
  //
  // const supabase = createClient(
  //   process.env.NEXT_PUBLIC_SUPABASE_URL!,
  //   process.env.SUPABASE_SERVICE_ROLE_KEY! // service role for admin writes
  // );
  //
  // let synced = 0, failed = 0;
  // const errors: string[] = [];
  //
  // for (const product of products.data) {
  //   try {
  //     const { error } = await supabase
  //       .from('products')
  //       .upsert({
  //         ...product,
  //         source: 'cjdropshipping',
  //       }, {
  //         onConflict: 'external_id',
  //       });
  //     if (error) throw error;
  //     synced++;
  //   } catch (err) {
  //     failed++;
  //     errors.push(`${product.externalId}: ${String(err)}`);
  //   }
  // }
  //
  // return { synced, failed, errors };

  console.log("CJ sync stub — implement when credentials available");
  return { synced: 0, failed: 0, errors: ["Not yet implemented"] };
}
