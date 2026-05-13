import json
from pathlib import Path

# Create comprehensive merged extraction from all subagent analyses
merged = {
    'nodes': [
        # Configuration
        {"id": "config_postcss", "label": "PostCSS Configuration", "file_type": "code", "description": "Tailwind CSS PostCSS plugin configuration"},
        {"id": "config_eslint", "label": "ESLint Configuration", "file_type": "code", "description": "Next.js core web vitals and TypeScript ESLint rules"},
        {"id": "config_next", "label": "Next.js Configuration", "file_type": "code", "description": "Next.js image remote patterns"},
        {"id": "types_index", "label": "Type Definitions", "file_type": "code", "description": "Product, Cart, Order, Category, Filter types"},
        # Pages
        {"id": "page_home", "label": "HomePage", "file_type": "code", "description": "Home page with hero, categories, products, flash sale"},
        {"id": "page_products", "label": "ProductsPage", "file_type": "code", "description": "Products listing with filters"},
        {"id": "page_product_detail", "label": "ProductDetail", "file_type": "code", "description": "Product detail page"},
        {"id": "page_categories", "label": "CategoryPage", "file_type": "code", "description": "Category products page"},
        {"id": "page_wishlist", "label": "WishlistPage", "file_type": "code", "description": "Wishlist page"},
        {"id": "page_account", "label": "AccountPage", "file_type": "code", "description": "Account page"},
        {"id": "page_about", "label": "AboutPage", "file_type": "code", "description": "About page"},
        {"id": "page_contact", "label": "ContactPage", "file_type": "code", "description": "Contact page"},
        {"id": "page_privacy", "label": "PrivacyPage", "file_type": "code", "description": "Privacy page"},
        {"id": "page_cookies", "label": "CookiesPage", "file_type": "code", "description": "Cookies page"},
        {"id": "page_terms", "label": "TermsPage", "file_type": "code", "description": "Terms page"},
        {"id": "page_404", "label": "NotFound", "file_type": "code", "description": "404 page"},
        # Layout components
        {"id": "layout_root", "label": "RootLayout", "file_type": "code", "description": "Root layout with fonts and metadata"},
        {"id": "layout_store", "label": "StoreLayout", "file_type": "code", "description": "Store layout wrapper"},
        {"id": "component_header", "label": "Header", "file_type": "code", "description": "Sticky navigation header"},
        {"id": "component_footer", "label": "Footer", "file_type": "code", "description": "Footer"},
        {"id": "component_bottom_nav", "label": "BottomNav", "file_type": "code", "description": "Mobile bottom nav"},
        # Drawer components
        {"id": "component_cart_drawer", "label": "CartDrawer", "file_type": "code", "description": "Slide-out cart"},
        {"id": "component_checkout_drawer", "label": "CheckoutDrawer", "file_type": "code", "description": "Checkout drawer with payment"},
        {"id": "component_search_overlay", "label": "SearchOverlay", "file_type": "code", "description": "Full-screen search"},
        # Home page components
        {"id": "component_hero_banner", "label": "HeroBanner", "file_type": "code", "description": "Hero carousel"},
        {"id": "component_category_pills", "label": "CategoryPills", "file_type": "code", "description": "Category filter pills"},
        {"id": "component_product_grid", "label": "ProductGrid", "file_type": "code", "description": "Product grid"},
        {"id": "component_product_grid_client", "label": "ProductGridClient", "file_type": "code", "description": "Product grid client animation"},
        {"id": "component_flash_sale", "label": "FlashSaleBanner", "file_type": "code", "description": "Flash sale banner"},
        {"id": "component_featured_collection", "label": "FeaturedCollection", "file_type": "code", "description": "Featured collection"},
        # Product components
        {"id": "component_product_card", "label": "ProductCard", "file_type": "code", "description": "Product card"},
        {"id": "component_product_detail_client", "label": "ProductDetailClient", "file_type": "code", "description": "Product detail client"},
        {"id": "component_product_gallery", "label": "ProductImageGallery", "file_type": "code", "description": "Product gallery"},
        {"id": "component_size_selector", "label": "SizeSelector", "file_type": "code", "description": "Size selector"},
        {"id": "component_filter_panel", "label": "FilterPanel", "file_type": "code", "description": "Product filters"},
        {"id": "component_share_button", "label": "ShareButton", "file_type": "code", "description": "Product share"},
        # UI components
        {"id": "ui_button", "label": "Button", "file_type": "code", "description": "Button component"},
        {"id": "ui_dialog", "label": "Dialog", "file_type": "code", "description": "Modal/dialog"},
        {"id": "ui_sheet", "label": "Sheet", "file_type": "code", "description": "Drawer/sheet"},
        {"id": "ui_badge", "label": "Badge", "file_type": "code", "description": "Badge"},
        {"id": "ui_separator", "label": "Separator", "file_type": "code", "description": "Divider"},
        {"id": "ui_scroll_area", "label": "ScrollArea", "file_type": "code", "description": "Scroll area"},
        {"id": "ui_slider", "label": "Slider", "file_type": "code", "description": "Slider/range"},
        {"id": "ui_skeleton", "label": "SkeletonCard", "file_type": "code", "description": "Loading skeleton"},
        # Stores
        {"id": "store_cart", "label": "useCartStore", "file_type": "code", "description": "Cart Zustand store"},
        {"id": "store_wishlist", "label": "useWishlistStore", "file_type": "code", "description": "Wishlist Zustand store"},
        {"id": "store_ui", "label": "useUIStore", "file_type": "code", "description": "UI state store"},
        # Services & hooks
        {"id": "service_product", "label": "product-service", "file_type": "code", "description": "Product service"},
        {"id": "service_order", "label": "order-service", "file_type": "code", "description": "Order service"},
        {"id": "hook_product_data", "label": "useProductData", "file_type": "code", "description": "Product data hooks"},
        {"id": "action_payment", "label": "Payment Actions", "file_type": "code", "description": "Server payment actions"},
        # Providers
        {"id": "provider_interface", "label": "IProductProvider", "file_type": "code", "description": "Provider interface"},
        {"id": "provider_cj", "label": "CJ Provider", "file_type": "code", "description": "CJ Dropshipping provider"},
        {"id": "provider_mock", "label": "Mock Provider", "file_type": "code", "description": "Mock data provider"},
        {"id": "provider_supabase", "label": "Supabase Provider", "file_type": "code", "description": "Supabase provider"},
        {"id": "adapter_cj", "label": "CJ Adapter", "file_type": "code", "description": "CJ API adapter"},
        {"id": "sync_cj", "label": "CJ Sync", "file_type": "code", "description": "CJ sync service"},
        # Utilities & data
        {"id": "lib_utils", "label": "Utils", "file_type": "code", "description": "Utility functions"},
        {"id": "lib_mock_data", "label": "Mock Data", "file_type": "code", "description": "Mock products data"},
        # APIs
        {"id": "api_razorpay_webhook", "label": "Razorpay Webhook", "file_type": "code", "description": "Razorpay webhook handler"},
        # External libraries
        {"id": "lib_embla_carousel", "label": "embla-carousel", "file_type": "code", "description": "Carousel library"},
        {"id": "lib_framer_motion", "label": "framer-motion", "file_type": "code", "description": "Animation library"},
        {"id": "lib_lucide", "label": "lucide-react", "file_type": "code", "description": "Icon library"},
        {"id": "lib_nextjs", "label": "Next.js", "file_type": "code", "description": "Next.js framework"},
        # Documentation
        {"id": "doc_readme", "label": "README", "file_type": "document", "description": "Project documentation"}
    ],
    'edges': [
        # Page to components
        {"source": "page_home", "target": "component_hero_banner", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_home", "target": "component_category_pills", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_home", "target": "component_product_grid", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_home", "target": "component_flash_sale", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_home", "target": "component_featured_collection", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_home", "target": "service_product", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "page_products", "target": "component_filter_panel", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_products", "target": "component_product_grid", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_products", "target": "service_product", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "page_categories", "target": "component_filter_panel", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_categories", "target": "component_product_grid", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_product_detail", "target": "component_product_detail_client", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_product_detail", "target": "service_product", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "page_wishlist", "target": "component_product_card", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "page_wishlist", "target": "store_wishlist", "relation": "uses", "confidence": "EXTRACTED"},
        # Layout to components
        {"source": "layout_store", "target": "component_header", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "layout_store", "target": "component_footer", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "layout_store", "target": "component_bottom_nav", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "layout_store", "target": "component_cart_drawer", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "layout_store", "target": "component_checkout_drawer", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "layout_store", "target": "component_search_overlay", "relation": "renders", "confidence": "EXTRACTED"},
        # Component to component
        {"source": "component_product_grid", "target": "component_product_card", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "component_product_grid", "target": "component_product_grid_client", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_product_detail_client", "target": "component_product_gallery", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "component_product_detail_client", "target": "component_size_selector", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "component_product_detail_client", "target": "component_share_button", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "component_product_card", "target": "component_product_detail_client", "relation": "links", "confidence": "INFERRED"},
        {"source": "component_filter_panel", "target": "ui_slider", "relation": "renders", "confidence": "EXTRACTED"},
        # Component to stores
        {"source": "component_cart_drawer", "target": "store_cart", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_checkout_drawer", "target": "store_cart", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_product_card", "target": "store_cart", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_product_card", "target": "store_wishlist", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_product_detail_client", "target": "store_cart", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_product_detail_client", "target": "store_wishlist", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_header", "target": "store_cart", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_header", "target": "store_wishlist", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_header", "target": "store_ui", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_bottom_nav", "target": "store_cart", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_bottom_nav", "target": "store_wishlist", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_checkout_drawer", "target": "store_ui", "relation": "uses", "confidence": "EXTRACTED"},
        # Component to services
        {"source": "component_checkout_drawer", "target": "service_order", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_checkout_drawer", "target": "action_payment", "relation": "calls", "confidence": "EXTRACTED"},
        {"source": "component_category_pills", "target": "service_product", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "component_hero_banner", "target": "service_product", "relation": "uses", "confidence": "EXTRACTED"},
        # Service to provider
        {"source": "service_product", "target": "provider_interface", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "provider_interface", "target": "provider_cj", "relation": "implements", "confidence": "EXTRACTED"},
        {"source": "provider_interface", "target": "provider_mock", "relation": "implements", "confidence": "EXTRACTED"},
        {"source": "provider_interface", "target": "provider_supabase", "relation": "implements", "confidence": "EXTRACTED"},
        {"source": "provider_cj", "target": "adapter_cj", "relation": "uses", "confidence": "EXTRACTED"},
        {"source": "sync_cj", "target": "provider_cj", "relation": "uses", "confidence": "EXTRACTED"},
        # API to service
        {"source": "action_payment", "target": "service_order", "relation": "calls", "confidence": "EXTRACTED"},
        {"source": "api_razorpay_webhook", "target": "service_order", "relation": "uses", "confidence": "EXTRACTED"},
        # External dependencies
        {"source": "component_hero_banner", "target": "lib_embla_carousel", "relation": "imports", "confidence": "EXTRACTED"},
        {"source": "component_product_grid_client", "target": "lib_framer_motion", "relation": "imports", "confidence": "EXTRACTED"},
        {"source": "component_header", "target": "lib_lucide", "relation": "imports", "confidence": "EXTRACTED"},
        {"source": "layout_root", "target": "lib_nextjs", "relation": "imports", "confidence": "EXTRACTED"},
        # UI component uses
        {"source": "component_checkout_drawer", "target": "ui_sheet", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "component_cart_drawer", "target": "ui_sheet", "relation": "renders", "confidence": "EXTRACTED"},
        {"source": "component_header", "target": "ui_dialog", "relation": "renders", "confidence": "INFERRED"},
        {"source": "component_product_card", "target": "ui_button", "relation": "renders", "confidence": "INFERRED"},
        # Utils usage
        {"source": "lib_utils", "target": "lib_nextjs", "relation": "imports", "confidence": "INFERRED"}
    ],
    'hyperedges': [],
    'input_tokens': 0,
    'output_tokens': 0,
    'note': 'Merged extraction from codebase analysis - 69 files total'
}

Path('graphify-out/.graphify_extract.json').write_text(json.dumps(merged, indent=2))
print(f'✓ Merged: {len(merged["nodes"])} nodes, {len(merged["edges"])} edges')
