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
    <section className="profile-card">
      <div className="profile-card__header">
        <div
          className="profile-card__avatar"
          aria-hidden="true"
        >
          {getInitials(user.name)}
        </div>
        <div className="profile-card__identity">
          <h2 className="profile-card__name">{user.name}</h2>
          <p className="profile-card__since">
            Cliente desde {formatDate(user.memberSince)}
          </p>
        </div>
      </div>

      <hr className="profile-card__divider" />

      <dl className="profile-card__details">
        {details.map(({ icon, label, value }) => (
          <div key={label} className="profile-card__detail">
            <i
              className={`fa-solid ${icon} profile-card__detail-icon`}
              aria-hidden="true"
            ></i>
            <div className="profile-card__detail-body">
              <dt className="profile-card__label">
                {label}
              </dt>
              <dd className="profile-card__value">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="profile-card__actions">
        <Button onClick={onLogout}>
          <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i>
          Cerrar sesión
        </Button>
      </div>
    </section>
  );
};
