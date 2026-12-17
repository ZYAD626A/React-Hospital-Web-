import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

import SectionTitle from "../common/SectionTitle";

function Contact() {
  const contactInfo = [
    {
      id: 1,
      icon: Phone,
      title: "اتصل بنا",
      value: "سيتم إضافة رقم المستشفى",
    },
    {
      id: 2,
      icon: Mail,
      title: "البريد الإلكتروني",
      value: "سيتم إضافة البريد الإلكتروني",
    },
    {
      id: 3,
      icon: MapPin,
      title: "العنوان",
      value: "سيتم تحديد موقع المستشفى",
    },
    {
      id: 4,
      icon: Clock,
      title: "مواعيد العمل",
      value: "يوميًا - على مدار 24 ساعة",
    },
  ];

  function handleSubmit(event) {
    event.preventDefault();

    alert("النموذج تجريبي حاليًا، وسيتم ربطه بالخادم لاحقًا.");
  }

  return (
    <section className="bg-white px-6 py-20" id="contact">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="تواصل معنا"
          title="نحن هنا لمساعدتك"
          description="يسعدنا استقبال استفساراتك ومساعدتك في الوصول إلى أفضل رعاية طبية."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-primary">معلومات التواصل</h3>

            <p className="mt-4 leading-8 text-slate-500">
              يمكنك التواصل معنا من خلال وسائل الاتصال التالية، وسنكون سعداء
              بمساعدتك.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-100 bg-surface p-6"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                      <Icon size={23} />
                    </div>

                    <h4 className="mt-5 font-bold text-primary">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-100 bg-surface p-7 shadow-sm md:p-9">
            <h3 className="text-2xl font-bold text-primary">أرسل لنا رسالة</h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              املأ البيانات التالية وسنتواصل معك.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  الاسم بالكامل
                </label>

                <input
                  type="text"
                  required
                  placeholder="اكتب اسمك"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  البريد الإلكتروني
                </label>

                <input
                  type="email"
                  required
                  placeholder="example@email.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  موضوع الرسالة
                </label>

                <input
                  type="text"
                  required
                  placeholder="موضوع رسالتك"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  الرسالة
                </label>

                <textarea
                  required
                  rows="5"
                  placeholder="اكتب رسالتك هنا..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-white transition hover:bg-primary/90"
              >
                <Send size={19} />
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
