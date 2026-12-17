import Logo from "../common/Logo";
import Button from "../common/Button";
import { Link } from "react-router-dom";


function Navbar() {
  
  return (
    <nav className="border-b border-slate-100">
      <div className="mx-auto flex items-center justify-between px-6 py-5 bg-white z-30 fixed top-0 left-0 w-full">
        <Logo />

        <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
          <Link to="#home">الرئيسية</Link>
          <Link to="#services">خدماتنا</Link>
          <Link to="#about">عن المستشفى</Link>
          <Link to="#contact">تواصل معنا</Link>
        </div>

        <Button>تسجيل الدخول</Button>
      </div>
    </nav>
  );
}

export default Navbar;
