
function SectionTitle({
  subtitle,
  title,
  description,
  align = "center",
}) {
  const alignment =
    align === "right" ? "text-right" : "text-center";

  return (
    <div className={`mx-auto max-w-2xl ${alignment}`}>
      <span className="font-bold text-amber-600">
        {subtitle}
      </span>

      <h2 className="mt-3 text-3xl font-extrabold leading-relaxed text-primary md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 leading-8 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
