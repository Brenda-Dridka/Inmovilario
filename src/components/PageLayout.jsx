import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F2EFE7]">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
