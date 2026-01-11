function Counter({ count, increment, decrement }) {
    return (
        <div className="counter-controls">
            <button className="btn secondary" onClick={decrement}>-</button>
            <span className="count-display">{count}</span>
            <button className="btn primary" onClick={increment}>+</button>
        </div>
    );
}

export default Counter;
