import Parent from "./Parent";

const users = [
    { id: 1, name: "JD", age: 22 },
    { id: 2, name: "Dhana", age: 24 }
];

function Grandparent() {
    const onUserSelect = user => {
        alert(`Selected: ${user.name}`);
        console.log("User Selected:", user);
    };

    return (
        <div className="grandparent-container">
            <h4>Grandparent Component (Prop Drilling)</h4>
            <Parent users={users} onUserSelect={onUserSelect} />
        </div>
    );
}

export default Grandparent;
