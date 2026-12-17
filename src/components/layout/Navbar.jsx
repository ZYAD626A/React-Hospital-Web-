import Logo from "../common/Logo";
import Button from "../common/Button";
 

function Navbar() {
  
  return (
    <nav className="border-b border-slate-100">
      <div className="mx-auto flex items-center justify-between px-6 py-5 bg-white z-30 fixed top-0 left-0 w-full">
        <Logo />

        <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
          <a href="#home">الرئيسية</a>
          <a href="#services">خدماتنا</a>
          <a href="#about">عن المستشفى</a>
          <a href="#contact">تواصل معنا</a>
        </div>

        <Button>تسجيل الدخول</Button>
      </div>
    </nav>
  );
}

export default Navbar;
