# Shopzova Codebase - Architecture Graph Report

## Summary
- **Total Nodes**: 65 (components, pages, services, stores, utilities)
- **Total Edges**: 61 (relationships and dependencies)
- **Communities**: 24 (clustered functional groups)
- **Type**: Next.js 13+ App Router E-commerce Application

## Architecture Overview

### Core Architecture Layers

1. **Data Layer**
   - Services: product-service, order-service
   - Providers: CJ Dropshipping, Supabase, Mock (interface-based)
   - Adapters: CJ API response adapter
   - Sync: CJ synchronization service

2. **State Management Layer**
   - useCartStore: Shopping cart with Zustand
   - useWishlistStore: Wishlist management
   - useUIStore: UI state (modals, drawers, overlays)

3. **Presentation Layer**
   - Pages: Home, Products, Categories, Details, Account, Wishlist
   - Layout: Root, Store (with Header, Footer, BottomNav)
   - Drawers: Cart, Checkout (with Razorpay payment)
   - Search: Full-screen search overlay

4. **Component Library**
   - Product: ProductCard, ProductGrid, FilterPanel, ImageGallery
   - Home: HeroBanner, CategoryPills, FlashSale, FeaturedCollection
   - UI Kit: Button, Dialog, Sheet, Separator, Slider, Badge, ScrollArea

5. **Payment Integration**
   - Razorpay webhook endpoint
   - Server-side payment actions
   - Order service for payment status updates

## God Nodes (High-Connectivity Hubs)

Highly connected components serving as architectural bridges:

1. **store_ui** - UI state coordinator
   - Used by: Header, BottomNav, Cart, Checkout drawers
   - Manages: Modal states, drawer visibility, search overlay

2. **component_product_card** - Reusable product display
   - Used across: Home, Products, Categories, Wishlist pages
   - Integrates: Cart & Wishlist stores

3. **component_product_grid** - Layout orchestrator
   - Renders: Product cards with client-side animations
   - Used by: Multiple listing pages

4. **service_product** - Data source abstraction
   - Implements: Provider pattern (CJ, Mock, Supabase)
   - Serves: All product-related queries

5. **component_header** - Navigation hub
   - Integrates: Cart, Wishlist, Search, Auth icons
   - Manages: UI state for modal toggles

## Community Structure

**Community Detection Results (24 groups)**:

### 1. Configuration Cluster
   - PostCSS, ESLint, Next.js, TypeScript configs

### 2. Page Layer Cluster
   - Home, Products, Categories, Details, Account, Wishlist pages

### 3. Layout Infrastructure
   - Root & Store layouts with primary navigation

### 4. Navigation & Commerce UI
   - Header, Footer, BottomNav
   - Cart, Checkout, Search components

### 5. Product Showcase
   - Product cards, grid, gallery, size selector

### 6. Filtering & Discovery
   - FilterPanel, CategoryPills, SearchOverlay

### 7. State Management Cluster
   - Cart, Wishlist, UI stores (Zustand instances)

### 8. Data Access Layer
   - Services (product, order)
   - Providers (CJ, Mock, Supabase)

### 9. Animations & Effects
   - Framer Motion integration
   - ProductGridClient animations

### 10. Hero & Promotional
   - HeroBanner, FlashSale, FeaturedCollection

### 11-24. Additional UI & Utility Clusters
   - Base UI components (Button, Dialog, Sheet, etc.)
   - Utilities and mock data
   - External library bridges

## Surprising Connections

Unexpected or notable relationships:

1. **Direct Page-to-Service coupling** - Some pages directly call service-product
2. **Store ubiquity** - useUIStore accessed from 6+ layout components
3. **ProductCard reuse** - Single component shared across 4+ page types
4. **Drawer complexity** - CheckoutDrawer manages: Cart, Stores, Services, Payment
5. **Provider abstraction** - Service layer successfully abstracts data sources

## Key Patterns Detected

1. **Provider Pattern**: IProductProvider with multiple implementations
2. **Store Pattern**: Zustand stores for distributed state management
3. **Drawer Pattern**: Reusable drawer infrastructure (Cart, Checkout)
4. **Grid-based UI**: ProductGrid as the standard listing pattern
5. **Server/Client Split**: Pages are Server Components, interactive parts are Client

## File Organization


### Code Structure by Type

- **Code** (64 items)
  - AboutPage
  - AccountPage
  - Badge
  - BottomNav
  - Button
  - CJ Adapter
  - CJ Provider
  - CJ Sync
  - CartDrawer
  - CategoryPage
  - ... and 54 more
- **Document** (1 items)
  - README


## Recommendations

1. **Consider Service Facade**: Abstract payment and order into a unified service
2. **Test Provider Implementations**: Each provider should be independently testable
3. **UI Component Library**: Extract shared UI patterns into a dedicated folder
4. **Store Consolidation**: Consider combining UI stores where appropriate
5. **API Documentation**: Document provider interface expectations clearly

## Next Steps

- Run graphify query to explore specific node paths
- Use graph.html for interactive visualization
- Query god nodes for refactoring candidates
- Analyze cycles in the dependency graph
