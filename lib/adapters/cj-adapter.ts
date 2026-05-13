/**
 * CJdropshipping API Response Adapter
 *
 * Maps CJ API response shapes to internal Product/Category interfaces.
 * Used by CJDropshippingProvider and cj-sync utility.
 *
 * CJ API docs: https://developers.cjdropshipping.com
 */

import type { Product, ProductVariant, ProductColor, Category } from "@/types";

// ─── CJ API Response Types ──────────────────────────────────────────────────

export interface CJProductResponse {
  pid: string;
  productNameEn: string;
  productSku: string;
  sellPrice: number;
  suggestSellPrice?: number;
  productImage: string;
  productImages?: Array<{ imageUrl: string }>;
  categoryName: string;
  productType?: string;
  variants?: CJVariant[];
  productWeight?: number;
  description?: string;
  ratingScore?: number;
  reviewCount?: number;
}

export interface CJVariant {
  vid: string;
  variantNameEn: string;
  variantSku: string;
  variantSellPrice: number;
  variantImage?: string;
  propertyList?: Array<{
    propertyName: string;
    propertyValueName: string;
  }>;
}

// ─── Conversion Rate ─────────────────────────────────────────────────────────

const USD_TO_INR = Number(process.env.USD_TO_INR_RATE) || 84;

// ─── Product Adapter ─────────────────────────────────────────────────────────

export function adaptCJProduct(cj: CJProductResponse): Product {
  const slug = cj.productSku
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const images = [
    cj.productImage,
    ...(cj.productImages?.map((i) => i.imageUrl) ?? []),
  ].filter(Boolean);

  const originalPrice = cj.suggestSellPrice ?? cj.sellPrice * 1.3;
  const discount = Math.round(
    ((originalPrice - cj.sellPrice) / originalPrice) * 100
  );

  // Extract sizes from variants
  const sizeVariants = (cj.variants ?? []).filter((v) =>
    v.propertyList?.some(
      (p) =>
        p.propertyName.toLowerCase() === "size" ||
        p.propertyName.toLowerCase() === "shoe size"
    )
  );
  const sizes =
    sizeVariants.length > 0
      ? [
          ...new Set(
            sizeVariants.flatMap(
              (v) =>
                v.propertyList
                  ?.filter(
                    (p) =>
                      p.propertyName.toLowerCase() === "size" ||
                      p.propertyName.toLowerCase() === "shoe size"
                  )
                  .map((p) => p.propertyValueName) ?? []
            )
          ),
        ]
      : undefined;

  // Determine size type
  let sizeType: Product["sizeType"] = undefined;
  if (sizes && sizes.length > 0) {
    const first = sizes[0].toLowerCase();
    if (["xs", "s", "m", "l", "xl", "xxl"].includes(first)) {
      sizeType = "clothing";
    } else if (/^\d+$/.test(first)) {
      sizeType = "shoes";
    } else {
      sizeType = "clothing";
    }
  }

  // Extract colors from variants
  const colorVariants = (cj.variants ?? []).flatMap(
    (v) =>
      v.propertyList
        ?.filter((p) => p.propertyName.toLowerCase() === "color")
        .map((p) => p.propertyValueName) ?? []
  );
  const uniqueColors = [...new Set(colorVariants)];
  const colors: ProductColor[] | undefined =
    uniqueColors.length > 0
      ? uniqueColors.map((name) => ({
          name,
          hex: guessColorHex(name),
        }))
      : undefined;

  const category = normalizeCJCategory(cj.categoryName);
  const categoryGroup = getCategoryGroup(cj.categoryName);

  return {
    id: cj.pid,
    slug,
    name: cj.productNameEn,
    description: cj.description ?? cj.productNameEn,
    category,
    categoryGroup,
    price: Math.round(cj.sellPrice * USD_TO_INR),
    originalPrice: Math.round(originalPrice * USD_TO_INR),
    discount,
    currency: "INR",
    image: images[0] ?? "",
    images,
    variants: cj.variants?.map(adaptCJVariant),
    sizes,
    sizeType,
    colors,
    rating: cj.ratingScore ?? 4.0,
    reviewCount: cj.reviewCount ?? 0,
    inStock: true,
    source: "cjdropshipping",
    externalId: cj.pid,
    supplierSku: cj.productSku,
  };
}

// ─── Variant Adapter ─────────────────────────────────────────────────────────

function adaptCJVariant(v: CJVariant): ProductVariant {
  const attributes: Record<string, string> = {};
  v.propertyList?.forEach((p) => {
    attributes[p.propertyName.toLowerCase()] = p.propertyValueName;
  });

  return {
    id: v.vid,
    name: v.variantNameEn,
    sku: v.variantSku,
    price: Math.round(v.variantSellPrice * USD_TO_INR),
    originalPrice: Math.round(v.variantSellPrice * USD_TO_INR * 1.3),
    image: v.variantImage,
    inStock: true,
    attributes,
  };
}

// ─── Category Adapter ────────────────────────────────────────────────────────

export function adaptCJCategory(
  cjCategory: { categoryId: string; categoryName: string },
  index: number
): Category {
  const slug = cjCategory.categoryName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    id: cjCategory.categoryId,
    name: cjCategory.categoryName,
    slug,
    group: getCategoryGroup(cjCategory.categoryName),
    icon: "Package",
    image: "",
  };
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function normalizeCJCategory(cjCategory: string): string {
  const map: Record<string, string> = {
    Clothing: "clothing",
    Shoes: "footwear",
    Electronics: "electronics",
    Watches: "electronics",
    "Beauty & Health": "beauty",
    Sports: "sports",
    "Home & Garden": "home-decor",
    Bags: "accessories",
    Jewelry: "accessories",
  };
  return map[cjCategory] ?? cjCategory.toLowerCase().replace(/\s+/g, "-");
}

function getCategoryGroup(cjCategory: string): string {
  const fashion = ["Clothing", "Shoes", "Bags", "Accessories", "Jewelry"];
  const tech = ["Electronics", "Phones", "Computers", "Watches", "Cameras"];
  const home = ["Home & Garden", "Kitchen", "Furniture"];
  const health = ["Beauty & Health", "Sports", "Fitness"];

  if (fashion.some((c) => cjCategory.includes(c))) return "fashion";
  if (tech.some((c) => cjCategory.includes(c))) return "gadgets";
  if (home.some((c) => cjCategory.includes(c))) return "home";
  if (health.some((c) => cjCategory.includes(c))) return "health";
  return "general";
}

function guessColorHex(colorName: string): string {
  const map: Record<string, string> = {
    black: "#000000",
    white: "#FFFFFF",
    red: "#EF4444",
    blue: "#3B82F6",
    green: "#22C55E",
    yellow: "#EAB308",
    pink: "#EC4899",
    purple: "#A855F7",
    orange: "#F97316",
    brown: "#92400E",
    navy: "#1E3A5F",
    grey: "#6B7280",
    gray: "#6B7280",
    gold: "#D4AF37",
    silver: "#C0C0C0",
    beige: "#F5F5DC",
  };
  return map[colorName.toLowerCase()] ?? "#6B7280";
}
