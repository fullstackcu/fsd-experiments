import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="experiment-card">
      <div style={{ width: '100%' }}>
        <small style={{ opacity: 0.6, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Experiment 1.1</small>
        <h2>Counter</h2>
      </div>
      
      <div style={{ 
        fontSize: '4rem', 
        fontWeight: 'bold', 
        color: 'var(--primary-color)',
        margin: '20px 0'
      }}>
        {count}
      </div>
      
      <div style={{ display: 'flex', gap: '12px' }}>
        <button 
          onClick={() => setCount(count - 1)}
          style={{ width: '50px', height: '50px', fontSize: '1.5rem', borderRadius: '50%' }}
        >
          -
        </button>
        <button 
          onClick={() => setCount(count + 1)}
          style={{ width: '50px', height: '50px', fontSize: '1.5rem', borderRadius: '50%' }}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default Counter;
