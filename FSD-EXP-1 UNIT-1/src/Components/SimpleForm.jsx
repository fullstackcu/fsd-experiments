import { useState } from "react";

function SimpleForm() {
  const [name, setName] = useState("");

  return (
    <div className="experiment-card">
      <div style={{ width: '100%' }}>
        <small style={{ opacity: 0.6, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Experiment 1.4</small>
        <h2>Form</h2>
      </div>

      <div style={{ width: '100%' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Enter your name:</label>
        <input
          placeholder="e.g. John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        backgroundColor: 'var(--bg-color)', 
        borderRadius: '8px', 
        width: '100%',
        boxSizing: 'border-box',
        textAlign: 'center',
        border: '1px dashed var(--card-border)'
      }}>
        <p style={{ margin: 0, fontSize: '1.1rem' }}>
          Hello, <strong style={{ color: 'var(--primary-color)' }}>{name || 'Guest'}</strong>!
        </p>
      </div>
    </div>
  );
}

export default SimpleForm;
