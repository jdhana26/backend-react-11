import PropTypes from "prop-types";

function Child({ user, onUserSelect }) {
    if (!user) return <p>No user selected.</p>;
    return (
        <div className="child-card">
            <p><strong>{user.name}</strong> - {user.age} years old</p>
            <button className="btn secondary small" onClick={() => onUserSelect(user)}>Select User</button>
        </div>
    );
}

Child.propTypes = {
    user: PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string,
        age: PropTypes.number
    }),
    onUserSelect: PropTypes.func
};

export default Child;
