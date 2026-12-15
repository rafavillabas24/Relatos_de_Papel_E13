import { Button } from "../Button";

const getInitials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const formatDate = (date) =>
  new Date(date).toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric",
  });

export const ProfileCard = ({ user, onLogout }) => {
  const details = [
    { icon: "fa-envelope", label: "Email", value: user.email },
    { icon: "fa-phone", label: "Teléfono", value: user.phone },
    { icon: "fa-location-dot", label: "Dirección", value: user.address },
  ];

  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center gap-4">
        <div
          className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-2xl font-black text-white"
          aria-hidden="true"
        >
          {getInitials(user.name)}
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-text-muted">
            Cliente desde {formatDate(user.memberSince)}
          </p>
        </div>
      </div>

      <hr className="my-5 border-border" />

      <dl className="space-y-4">
        {details.map(({ icon, label, value }) => (
          <div key={label} className="flex gap-3">
            <i
              className={`fa-solid ${icon} mt-1 w-4 text-center text-primary`}
              aria-hidden="true"
            ></i>
            <div className="min-w-0">
              <dt className="text-xs uppercase tracking-wide text-text-muted">
                {label}
              </dt>
              <dd className="break-words">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid">
        <Button onClick={onLogout}>
          <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i>
          Cerrar sesión
        </Button>
      </div>
    </section>
  );
};
