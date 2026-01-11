function UserCard({ name, age, city, isAdmin }) {
  return (
    <div className="user-card">
      <h3>Hi {name}, {age} years old from {city}</h3>
      {isAdmin && <span className="badge admin-badge">Admin</span>}
    </div>
  );
}

export default UserCard;
