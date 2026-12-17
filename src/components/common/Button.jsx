function Button({ children, className }) {
  return (
    // rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-light
    <button className={` ${className}`}>{children}</button>
  );
}

export default Button;
