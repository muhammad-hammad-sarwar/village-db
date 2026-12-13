import Header from "@/app/_components/core/Header";
import Footer from "@/app/_components/core/Footer";
import MainContent from "./MainContent";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <MainContent>{children}</MainContent>
      <Footer />
    </div>
  );
}
