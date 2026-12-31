import Header from "@/app/_components/core/Header";
import Footer from "@/app/_components/core/Footer";
import ReduxProvider from "@/lib/redux/provider";
import CartInitializer from "@/features/cart/CartInitializer";
import WishlistProvider from "@/app/_components/wishlist/WishlistProvider";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReduxProvider>
      <CartInitializer />
      <WishlistProvider>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </WishlistProvider>
    </ReduxProvider>
  );
}
