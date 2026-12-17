import { Star, Quote } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { testimonials } from "../../data/testimonials";

function Testimonials() {
  return (
    <section className="bg-surface px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="آراء مرضانا"
          title="ثقتكم هي أكبر نجاح لنا"
          description="نسعد دائمًا بمعرفة تجارب المرضى وآرائهم حول خدماتنا الطبية."
        />

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="relative rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Quote Icon */}
              <div className="absolute left-7 top-7 text-amber-100">
                <Quote size={45} />
              </div>

              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }, (_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="mt-7 min-h-32 leading-9 text-slate-600">
                "{testimonial.comment}"
              </p>

              {/* Patient Info */}
              <div className="mt-7 flex items-center gap-4 border-t border-slate-100 pt-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-primary">{testimonial.name}</h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
