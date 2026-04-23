import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(1);
    return (
        <div>
            <p>Você clicou {count} vezes</p>
            <button onClick={() => setCount(count + 1)}>+</button>
            <p></p>
            <button onClick={() => setCount(count - 1)}>-</button>
        </div>
        
    )
    
}

export default Counter;