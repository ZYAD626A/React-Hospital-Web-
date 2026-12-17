import {
  CheckCircle2,
  ArrowLeft,
  HeartPulse,
  Users,
  Award,
  Building2,
} from "lucide-react";

function About() {
  const achievements = [
    {
      id: 1,
      icon: Users,
      number: "10K+",
      label: "مريض سنويًا",
    },
    {
      id: 2,
      icon: Award,
      number: "50+",
      label: "طبيب متخصص",
    },
    {
      id: 3,
      icon: Building2,
      number: "20+",
      label: "قسم طبي",
    },
  ];

  const benefits = [
    "فريق طبي متخصص وذو خبرة",
    "أحدث التقنيات والأجهزة الطبية",
    "رعاية واهتمام على مدار الساعة",
    "بيئة طبية آمنة ومريحة",
  ];

  return (
    <section id="about" className="bg-white px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* Hospital Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1000"
            alt="مبنى مستشفى الشفاء"
            className="h-[450px] w-full rounded-3xl object-cover shadow-xl"
          />

          <div className="absolute -bottom-7 -left-3 rounded-2xl bg-primary p-6 text-white shadow-xl md:-left-7">
            <HeartPulse size={35} />
            <h3 className="mt-3 text-2xl font-extrabold">رعايتك أولويتنا</h3>
            <p className="mt-1 text-sm text-slate-200">نهتم بصحتك في كل خطوة</p>
          </div>
        </div>

        {/* About Content */}
        <div>
          <span className="font-bold text-amber-600">من نحن</span>

          <h2 className="mt-3 text-3xl font-extrabold leading-relaxed text-primary md:text-4xl">
            نؤمن أن الرعاية الصحية تبدأ بالاهتمام بالإنسان
          </h2>

          <p className="mt-6 leading-9 text-slate-500">
            في مستشفى الشفاء، نسعى إلى تقديم خدمات طبية متكاملة تجمع بين الخبرة
            الطبية والتكنولوجيا الحديثة والاهتمام الإنساني، لنمنح كل مريض تجربة
            رعاية صحية متميزة.
          </p>

          <div className="mt-7 space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 size={21} className="shrink-0 text-emerald-600" />

                <span className="font-semibold text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>

          <button className="mt-8 flex items-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:bg-primary-light">
            تعرف علينا أكثر
            <ArrowLeft size={19} />
          </button>
        </div>
      </div>

      {/* Achievements */}
      <div className="mx-auto mt-24 grid max-w-7xl gap-6 sm:grid-cols-3">
        {achievements.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="rounded-2xl bg-surface p-7 text-center"
            >
              <Icon size={32} className="mx-auto text-primary" />

              <h3 className="mt-4 text-3xl font-extrabold text-primary">
                {item.number}
              </h3>

              <p className="mt-2 text-slate-500">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default About;
