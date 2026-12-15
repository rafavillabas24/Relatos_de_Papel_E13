export const Section = ({ title, subtitle, children }) => (
  <section className="w-full px-10 sm:px-14 md:px-24 lg:px-30 xl:px-40">
    <div className="flex flex-col gap-2 mb-6">
      <h2 className="text-2xl sm:text-3xl font-serif text-text">{title}</h2>
      {subtitle && <p className="text-text/75">{subtitle}</p>}
    </div>
    {children}
  </section>
);
