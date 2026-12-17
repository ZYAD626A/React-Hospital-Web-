import {
  HeartPulse,
  Phone,
  Mail,
  MapPin,
  ArrowLeft,
  Share2,
  Camera,
  Globe,
} from "lucide-react";

const quickLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "خدماتنا", href: "#services" },
  { label: "الأقسام الطبية", href: "#departments" },
  { label: "أطباؤنا", href: "#doctors" },
  { label: "تواصل معنا", href: "#contact" },
];

function Footer() {
  return (
    <footer className="bg-primary text-white">
      
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary">
                <HeartPulse size={27} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold">مستشفى الشفاء</h2>
                <p className="mt-1 text-xs text-white/60">Al Shifa Hospital</p>
              </div>
            </div>

            <p className="mt-6 max-w-xs text-sm leading-8 text-white/70">
              نقدم رعاية طبية متكاملة بأحدث التقنيات وعلى أيدي نخبة من الأطباء
              المتخصصين.
            </p>

            <div className="mt-6 flex gap-3">
              {[Share2, Camera, Globe].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label="تابعنا على مواقع التواصل"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-amber-500"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold">روابط سريعة</h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-white/70 transition hover:text-amber-400"
                  >
                    <ArrowLeft size={15} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-lg font-bold">مواعيد العمل</h3>

            <div className="mt-6 space-y-5 text-sm text-white/70">
              <div>
                <p className="font-semibold text-white">الطوارئ</p>
                <p className="mt-2">على مدار 24 ساعة</p>
              </div>

              <div>
                <p className="font-semibold text-white">العيادات الخارجية</p>
                <p className="mt-2">سيتم تحديد المواعيد لاحقًا</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold">تواصل معنا</h3>

            <div className="mt-6 space-y-5 text-sm text-white/70">
              <div className="flex items-center gap-3">
                <Phone size={19} className="text-amber-400" />
                <span>سيتم إضافة رقم الهاتف</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={19} className="text-amber-400" />
                <span>سيتم إضافة البريد الإلكتروني</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={19} className="text-amber-400" />
                <span>سيتم تحديد العنوان</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-sm text-white/60 md:flex-row">
          <p>© {new Date().getFullYear()} مستشفى الشفاء. جميع الحقوق محفوظة.</p>

          <p>صُمم بعناية لتقديم تجربة طبية أفضل.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
