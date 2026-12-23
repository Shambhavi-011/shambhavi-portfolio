function SectionHeading({ id, label, title, accent, children }) {
  return (
    <div>
      <p className="font-mono text-xs tracking-[0.2em] text-signal">{label}</p>

      <h2
        id={id}
        className="mt-4 text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl"
      >
        {title} <span className="text-violet-400">{accent}</span>
      </h2>

      {children && (
        <p className="mt-5 max-w-2xl leading-7 text-slate-300">{children}</p>
      )}
    </div>
  );
}

export default SectionHeading;
