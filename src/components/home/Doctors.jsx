
import { ArrowLeft, BriefcaseMedical } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { doctors } from "../../data/doctors";

function Doctors() {
  return (
    <section id="doctors" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <SectionTitle
          subtitle="فريقنا الطبي"
          title="نخبة من أفضل الأطباء"
          description="يضم مستشفى الشفاء فريقًا طبيًا متميزًا يمتلك الخبرة والكفاءة لتقديم أفضل رعاية."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <article
              key={doctor.id}
              className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="h-72 overflow-hidden bg-surface">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold text-primary">
                  {doctor.name}
                </h3>

                <p className="mt-2 font-semibold text-amber-600">
                  {doctor.specialty}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                  <BriefcaseMedical size={18} />
                  <span>{doctor.experience}</span>
                </div>

                <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-white">
                  عرض الملف الشخصي
                  <ArrowLeft size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Doctors;
