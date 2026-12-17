import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function MainLayout() {
  return (
    <main className="min-h-screen bg-white" dir="rtl">
      <Navbar />

      <Outlet />

      <Footer />
    </main>
  );
}

export default MainLayout;
