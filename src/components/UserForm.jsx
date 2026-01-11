import { useState } from "react";
import PropTypes from "prop-types";

function UserForm({ initialData, onSubmit, submitLabel }) {
    const [form, setForm] = useState(initialData);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return alert("Name is required");
        if (!form.email.trim()) return alert("Email is required");
        onSubmit(form);
    };

    return (
        <form className="user-form" onSubmit={handleSubmit}>
            <h4>User Form (Validation)</h4>
            <div className="input-group">
                <label>Name:</label>
                <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter name"
                />
            </div>
            <div className="input-group">
                <label>Email:</label>
                <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter email"
                />
            </div>
            <button type="submit" className="btn primary">{submitLabel}</button>
        </form>
    );
}

UserForm.defaultProps = {
    submitLabel: "Save",
    initialData: { name: "Dhana", email: "jd@gmail.com" }
};

UserForm.propTypes = {
    initialData: PropTypes.shape({
        name: PropTypes.string,
        email: PropTypes.string
    }),
    onSubmit: PropTypes.func.isRequired,
    submitLabel: PropTypes.string
};

export default UserForm;
