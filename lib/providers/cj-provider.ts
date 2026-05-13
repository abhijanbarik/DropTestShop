/**
 * CJDropshippingProvider — STUB
 *
 * Implement when CJ API credentials are available.
 * CJ API Base: https://developers.cjdropshipping.com/api2.0/v1
 * Auth: POST /authentication/getAccessToken
 * Products: GET /product/list
 * Product Detail: GET /product/query?pid={id}
 * Order: POST /shopping/order/createOrderV2
 *
 * Required env vars (server-only — no NEXT_PUBLIC_ prefix):
 *   CJ_EMAIL
 *   CJ_PASSWORD
 *   CJ_API_BASE
 *   USD_TO_INR_RATE
 */

import type { IProductProvider } from "./IProductProvider";
import type {
  Product,
  ProductFilters,
  PaginatedResult,
  Category,
  CategoryGroup,
  Banner,
  OrderItem,
  ShippingAddress,
} from "@/types";

// ─── Module-level Token Cache ─────────────────────────────────────────────────
// Shared across all CJDropshippingProvider instances within the Node.js process.
// CJ tokens expire in 24h — we refresh 5 minutes before expiry.
const TOKEN_TTL_MS = 23 * 60 * 60 * 1000; // 23h (CJ tokens last 24h)
let _cachedToken: string | null = null;
let _tokenExpiresAt: number = 0;

async function getCJAccessToken(baseUrl: string): Promise<string> {
  const now = Date.now();

  // Return cached token if still valid (with 5-min buffer before expiry)
  if (_cachedToken && now < _tokenExpiresAt - 5 * 60 * 1000) {
    return _cachedToken;
  }

  // POST /authentication/getAccessToken
  const res = await fetch(`${baseUrl}/authentication/getAccessToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.CJ_EMAIL,
      password: process.env.CJ_PASSWORD,
    }),
  });

  if (!res.ok) {
    throw new Error(`CJ auth HTTP ${res.status}: ${await res.text()}`);
  }

  const json = await res.json();
  const token = json.data?.accessToken ?? null;
  if (!token) throw new Error("CJ auth failed — no accessToken in response");

  // Cache the new token with expiry timestamp
  _cachedToken = token;
  _tokenExpiresAt = now + TOKEN_TTL_MS;

  return _cachedToken!;
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export class CJDropshippingProvider implements IProductProvider {
  private baseUrl =
    process.env.CJ_API_BASE ??
    "https://developers.cjdropshipping.com/api2.0/v1";

  // Convenience wrapper — components call this; token caching is automatic
  private async getToken(): Promise<string> {
    return getCJAccessToken(this.baseUrl);
  }

  async getProducts(
    filters?: ProductFilters
  ): Promise<PaginatedResult<Product>> {
    // TODO: implement using CJ /product/list
    // const token = await this.getToken();
    // const page = filters?.page ?? 1;
    // const limit = filters?.limit ?? 20;
    // const res = await fetch(
    //   `${this.baseUrl}/product/list?pageNum=${page}&pageSize=${limit}`,
    //   { headers: { "CJ-Access-Token": token } }
    // );
    // const { data } = await res.json();
    // const { adaptCJProduct } = await import("@/lib/adapters/cj-adapter");
    // return {
    //   data: data.list.map(adaptCJProduct),
    //   total: data.total,
    //   page,
    //   limit,
    //   hasMore: page * limit < data.total,
    // };
    throw new Error("CJDropshippingProvider.getProducts — set DATA_PROVIDER=mock");
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    // TODO: GET /product/query?pid={externalId}
    // Need to reverse-map slug → pid (store a slug→pid index in Supabase or KV store)
    throw new Error("CJDropshippingProvider.getProductBySlug — not yet implemented");
  }

  async getProductsByCategory(
    slug: string,
    filters?: ProductFilters
  ): Promise<PaginatedResult<Product>> {
    throw new Error("CJDropshippingProvider.getProductsByCategory — not yet implemented");
  }

  async getFeaturedProducts(): Promise<Product[]> {
    throw new Error("CJDropshippingProvider.getFeaturedProducts — not yet implemented");
  }

  async getTrendingProducts(): Promise<Product[]> {
    throw new Error("CJDropshippingProvider.getTrendingProducts — not yet implemented");
  }

  async getNewArrivals(): Promise<Product[]> {
    throw new Error("CJDropshippingProvider.getNewArrivals — not yet implemented");
  }

  async searchProducts(
    query: string,
    filters?: ProductFilters
  ): Promise<Product[]> {
    // TODO: GET /product/list?productNameEn={query}
    throw new Error("CJDropshippingProvider.searchProducts — not yet implemented");
  }

  async getRelatedProducts(
    productId: string,
    category: string
  ): Promise<Product[]> {
    throw new Error("CJDropshippingProvider.getRelatedProducts — not yet implemented");
  }

  async getCategories(): Promise<Category[]> {
    // TODO: GET /product/getCategory
    throw new Error("CJDropshippingProvider.getCategories — not yet implemented");
  }

  async getCategoryGroups(): Promise<CategoryGroup[]> {
    throw new Error("CJDropshippingProvider.getCategoryGroups — not yet implemented");
  }

  async getBanners(): Promise<Banner[]> {
    // CJ has no banner concept — return empty or fetch from Supabase
    return [];
  }

  async getTrendingSearches(): Promise<string[]> {
    return [];
  }

  async getRecentSearches(): Promise<string[]> {
    return [];
  }

  // ─── Order Placement ─────────────────────────────────────────────────────────────

  /**
   * Place an order with CJ Dropshipping
   *
   * CRITICAL: The vid (CJ Variant ID) must come from the product's supplierSku or externalId fields.
   * This is why storing those fields in the adapter was important — you need CJ's own IDs back
   * when placing the order, not your internal slugs.
   *
   * @param orderItems - Array of OrderItem objects (from order-service.cartItemsToOrderItems())
   * @param shippingAddress - Customer shipping address
   * @param orderNumber - Unique order identifier from your system (max 50 chars)
   * @returns CJ order response with orderId, tracking info, etc.
   */
  async placeCJOrder(
    orderItems: OrderItem[],
    shippingAddress: ShippingAddress,
    orderNumber: string
  ): Promise<CJOrderResponse> {
    const token = await this.getToken();

    // Filter only CJ items (in case of mixed-supplier orders)
    const cjItems = orderItems.filter((item) => item.source === "cjdropshipping");

    if (cjItems.length === 0) {
      throw new Error("No CJ items in order — cannot place CJ order");
    }

    // Build CJ order request
    const request: CJOrderRequest = {
      orderNumber,
      shippingCountryCode: shippingAddress.country,
      shippingCountry: shippingAddress.country,
      shippingProvince: shippingAddress.state,
      shippingCity: shippingAddress.city,
      shippingCustomerName: shippingAddress.fullName,
      shippingAddress: `${shippingAddress.addressLine1}${shippingAddress.addressLine2 ? " " + shippingAddress.addressLine2 : ""}`,
      shippingZip: shippingAddress.pincode,
      shippingPhone: shippingAddress.phone,
      fromCountryCode: "CN", // CJ ships from China
      logisticName: "CJ Packet", // Default logistics
      payType: 3, // Create order only (no payment initiation)
      platform: "Api",
      products: cjItems.map((item, index) => this.buildCJProductItem(item, index)),
    };

    // Call CJ API
    const res = await fetch(`${this.baseUrl}/shopping/order/createOrderV2`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "CJ-Access-Token": token,
      },
      body: JSON.stringify(request),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`CJ order creation HTTP ${res.status}: ${errorText}`);
    }

    const json = await res.json();

    if (!json.result || json.code !== 200) {
      throw new Error(`CJ order creation failed: ${json.message || "Unknown error"}`);
    }

    return json.data;
  }

  /**
   * Build a CJ product item from an OrderItem
   *
   * CRITICAL: The vid (CJ Variant ID) mapping logic:
   * - If selectedVariantId is provided, use it directly (it's already CJ's vid from ProductVariant.id)
   * - Otherwise, fall back to supplierSku (which is cj.productSku from the adapter)
   * - externalId (cj.pid) is the product ID, not the variant ID
   *
   * This is why storing supplierSku and externalId in the adapter was critical —
   * you need CJ's own IDs back when placing the order, not your internal slugs.
   */
  private buildCJProductItem(item: OrderItem, index: number): CJProductItem {
    // Priority 1: Use selectedVariantId if available (this is CJ's vid from ProductVariant.id)
    // Priority 2: Fall back to supplierSku (this is cj.productSku from the adapter)
    // Note: externalId is cj.pid (product ID), not variant ID
    const vid = item.selectedVariantId || item.supplierSku || item.externalId;

    if (!vid) {
      throw new Error(
        `Cannot place CJ order for item ${item.productId}: missing vid (selectedVariantId or supplierSku)`
      );
    }

    return {
      vid,
      sku: item.supplierSku || item.externalId || "",
      quantity: item.quantity,
      unitPrice: item.price,
      storeLineItemId: `${item.productId}-${index}`,
    };
  }
}

// ─── CJ Order Types ───────────────────────────────────────────────────────────────

/**
 * CJ Order Request (POST /shopping/order/createOrderV2)
 */
export interface CJOrderRequest {
  orderNumber: string;
  shippingCountryCode: string;
  shippingCountry: string;
  shippingProvince: string;
  shippingCity: string;
  shippingCustomerName: string;
  shippingAddress: string;
  shippingZip?: string;
  shippingPhone?: string;
  shippingAddress2?: string;
  shippingCounty?: string;
  houseNumber?: string;
  email?: string;
  taxId?: string;
  remark?: string;
  consigneeID?: string;
  payType?: number; // 1=Page payment, 2=Balance payment, 3=Create order only
  shopAmount?: number;
  platform?: string;
  iossType?: number; // 1=No IOSS, 2=Own IOSS, 3=CJ's IOSS
  iossNumber?: string;
  shopLogisticsType?: number; // 1=Platform Logistics (your storageId), 2=Seller Logistics, 3=Platform Logistics (CJ's storageId)
  storageId?: string;
  storeName?: string;
  storeOrderTime?: number;
  fromCountryCode: string;
  logisticName: string;
  products: CJProductItem[];
}

/**
 * CJ Product Item (within order request)
 */
export interface CJProductItem {
  vid: string; // CJ variant ID (CRITICAL: must come from supplierSku or externalId)
  sku: string; // CJ variant SKU
  quantity: number;
  unitPrice: number;
  storeLineItemId?: string;
  podProperties?: string;
}

/**
 * CJ Order Response (from createOrderV2)
 */
export interface CJOrderResponse {
  orderId: string;
  orderNumber: string;
  shipmentOrderId: string;
  iossAmount: string;
  iossTaxHandlingFee: string;
  postageAmount: string;
  productAmount: string;
  productOriginalAmount: string;
  productDiscountAmount: string;
  postageDiscountAmount: string;
  postageOriginalAmount: string;
  totalDiscountAmount: string;
  actualPayment: string;
  orderOriginalAmount: string;
  cjPayUrl: string;
  orderAmount: string;
  logisticsMiss: string;
  orderStatus: string;
  productInfoList: CJProductInfo[];
  interceptOrderReasons: string[];
}

/**
 * CJ Product Info (within order response)
 */
export interface CJProductInfo {
  vid: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  storeLineItemId: string;
}
