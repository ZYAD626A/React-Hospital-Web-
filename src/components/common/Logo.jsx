import { HeartPulse } from "lucide-react";

function Logo({ variant = "default" }) {
  const isLight = variant === "light";

  return (
    <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
          <HeartPulse size={28} />
      </div>

      <div>
        <h1
          className={`text-xl font-extrabold ${
            isLight ? "text-white" : "text-primary"
          }`}
        >
          مستشفى الشفاء
        </h1>

        <p className="text-xs text-slate-500">
          Al Shifa Hospital
        </p>
      </div>
    </div>
  );
}

export default Logo;