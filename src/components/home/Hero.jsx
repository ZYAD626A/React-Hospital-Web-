import { ArrowLeft, ShieldCheck, Stethoscope } from "lucide-react";

function Hero() {
  const heroImage = {
    basics: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1000",
    img1: "https://i.pinimg.com/736x/e9/fe/77/e9fe771976e15836a07a652e1392c0ce.jpg",
    img2: "https://i.pinimg.com/1200x/20/78/28/2078288227d55e1a236e06a73eac8e23.jpg",
    img3: "https://i.pinimg.com/736x/a9/85/ec/a985ecb065ad020350233ecbe0f158d4.jpg",
    img4: "https://i.pinimg.com/736x/c0/c9/8f/c0c98f14da4a46418d0855314359c4e2.jpg",
  };

  return (
    <section id="home" className="bg-surface px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm">
            <ShieldCheck size={18} />
            رعايتك الصحية أولويتنا
          </span>

          <h2 className="text-4xl font-extrabold leading-relaxed text-primary md:text-6xl">
            صحتك تستحق
            <span className="block text-amber-600">أفضل رعاية طبية</span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-9 text-slate-600">
            في مستشفى الشفاء، نقدم لك رعاية طبية متكاملة بأحدث التقنيات وعلى يد
            نخبة من الأطباء المتخصصين.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:bg-primary-light">
              احجز موعدك الآن
              <ArrowLeft size={19} />
            </button>

            <button className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-primary">
              اكتشف خدماتنا
            </button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            <div>
              <h3 className="text-3xl font-extrabold text-primary">15+</h3>
              <p className="text-sm text-slate-500">سنة من الخبرة</p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-primary">50+</h3>
              <p className="text-sm text-slate-500">طبيب متخصص</p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-primary">20+</h3>
              <p className="text-sm text-slate-500">قسم طبي</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src={heroImage.img1}
            alt="الرعاية الطبية في مستشفى الشفاء"
            className="h-[480px] w-full rounded-3xl object-cover shadow-xl"
          />

          <div className="absolute bottom-6 right-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Stethoscope size={25} />
            </div>

            <div>
              <p className="font-bold text-primary">رعاية متكاملة</p>
              <p className="text-xs text-slate-500">صحتك تهمنا</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
