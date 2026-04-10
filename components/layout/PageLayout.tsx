import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface PageLayoutProps {
  children: React.ReactNode;
}

/**
 * Wraps every page with the shared Navbar + Footer and offsets content
 * below the fixed 64px (h-16) navbar.
 */
export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-brand-cream">
      <Navbar />
      <main className="flex-1 pt-[92px]">{children}</main>
      <Footer />
    </div>
  );
}
