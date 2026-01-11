import { useState } from "react";
import Counter from "./Counter";

function CounterApp() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter-app">
            <h4>Counter App (Child -> Parent)</h4>
            <Counter
                count={count}
                increment={() => setCount(c => c + 1)}
                decrement={() => setCount(c => c - 1)}
            />
        </div>
    );
}

export default CounterApp;
