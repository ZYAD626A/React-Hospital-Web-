import { Clock, HeartPulse, Stethoscope } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

function Services() {
  const services = [
    {
      icon: HeartPulse,
      title: "أمراض القلب",
      desc: "رعاية متخصصة لصحة القلب والأوعية الدموية.",
    },
    {
      icon: Stethoscope,
      title: "الكشف الطبي",
      desc: "فحوصات طبية شاملة على يد أطباء متخصصين.",
    },
    {
      icon: Clock,
      title: "الطوارئ",
      desc: "خدمات استقبال الطوارئ على مدار الساعة.",
    },
  ];

  return (
    <section id="services" className=" px-6 py-20">
      <div className="mx-auto  max-w-7xl text-center">
        <SectionTitle
          subtitle={"خدماتنا الطبيه"}
          title={"  رعاية صحية في كل التخصصات"}
          description={" نقدم خدمات طبية متنوعة لتلبية احتياجاتك الصحية."}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="rounded-2xl border border-slate-100 bg-white p-8 text-right shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-surface p-4 text-primary">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-primary">
                  {service.title}
                </h3>

                <p className="mt-3 leading-8 text-slate-500">{service.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
