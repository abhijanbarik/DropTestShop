import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import CartDrawer from "@/components/layout/CartDrawer";
import CheckoutDrawer from "@/components/layout/CheckoutDrawer";
import SearchOverlay from "@/components/product/SearchOverlay";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <Footer />
      <BottomNav />
      <CartDrawer />
      <CheckoutDrawer />
      <SearchOverlay />
    </>
  );
}

