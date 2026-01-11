import Child from "./Child";

function Parent({ users, onUserSelect }) {
    const activeUsers = users.filter(u => u.age > 21);
    return (
        <div className="parent-container">
            <h5>Parent Component (Filtering users > 21)</h5>
            {activeUsers.map(user => (
                <Child key={user.id} user={user} onUserSelect={onUserSelect} />
            ))}
        </div>
    );
}

export default Parent;
