export const Section = ({ title, subtitle, children }) => (
  <section className="section">
    <div className="section__header">
      <h2 className="section__title">{title}</h2>
      {subtitle && <p className="section__subtitle">{subtitle}</p>}
    </div>
    {children}
  </section>
);
