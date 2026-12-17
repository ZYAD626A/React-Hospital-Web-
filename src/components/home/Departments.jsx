import { ArrowLeft } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { departments } from "../../data/departments";

function Departments() {
  return (
    <section id="departments" className="bg-surface px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="أقسامنا الطبية"
          title="تخصصات طبية متكاملة"
          description="نوفر مجموعة متنوعة من التخصصات الطبية لتقديم أفضل رعاية صحية."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <article
                key={department.id}
                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-surface p-4 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-primary">
                  {department.name}
                </h3>

                <p className="mt-3 leading-8 text-slate-500">
                  {department.description}
                </p>

                <button className="mt-6 flex items-center gap-2 font-bold text-primary transition group-hover:text-amber-600">
                  اكتشف القسم
                  <ArrowLeft size={18} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Departments;
