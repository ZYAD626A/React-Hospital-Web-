import {
  ShieldCheck,
  Clock,
  HeartHandshake,
  Award,
  Stethoscope,
  Ambulance,
} from "lucide-react";

import SectionTitle from "../common/SectionTitle";

const features = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "رعاية طبية موثوقة",
    description: "نلتزم بمعايير الجودة والسلامة في جميع خدماتنا الطبية.",
  },
  {
    id: 2,
    icon: Clock,
    title: "متاحون على مدار الساعة",
    description: "فريق الطوارئ جاهز لاستقبال الحالات في أي وقت.",
  },
  {
    id: 3,
    icon: HeartHandshake,
    title: "اهتمام بكل مريض",
    description: "نضع احتياجات المريض وراحته في مقدمة أولوياتنا.",
  },
  {
    id: 4,
    icon: Award,
    title: "فريق طبي متخصص",
    description: "أطباء يمتلكون الخبرة والكفاءة في تخصصاتهم المختلفة.",
  },
  {
    id: 5,
    icon: Stethoscope,
    title: "تخصصات متنوعة",
    description: "خدمات طبية متكاملة في مكان واحد.",
  },
  {
    id: 6,
    icon: Ambulance,
    title: "خدمات الطوارئ",
    description: "استجابة سريعة للحالات التي تحتاج إلى رعاية عاجلة.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-surface px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="لماذا تختارنا؟"
          title="صحتك في أيدٍ أمينة"
          description="نسعى لتقديم تجربة طبية متميزة تجمع بين الرعاية الإنسانية والخبرة الطبية."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.id}
                className="rounded-2xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-surface p-4 text-primary">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-primary">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-8 text-slate-500">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
