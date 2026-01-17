import { useState } from "react";

function ToDo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTask();
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="experiment-card">
      <div style={{ width: '100%' }}>
        <small style={{ opacity: 0.6, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Experiment 1.2</small>
        <h2>To-Do</h2>
      </div>

      <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="New task..."
          style={{ flexGrow: 1 }}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul style={{ 
        width: '100%', 
        padding: 0, 
        listStyle: 'none', 
        maxHeight: '200px', 
        overflowY: 'auto' 
      }}>
        {tasks.map((t, i) => (
          <li key={i} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            padding: '10px', 
            borderBottom: '1px solid var(--card-border)',
            alignItems: 'center' 
          }}>
            <span>{t}</span>
            <button 
              onClick={() => removeTask(i)}
              style={{ 
                background: 'transparent', 
                color: '#ff4d4f', 
                padding: '4px', 
                fontSize: '0.9rem' 
              }}
            >
              ✕
            </button>
          </li>
        ))}
        {tasks.length === 0 && (
          <p style={{ textAlign: 'center', opacity: 0.5, fontStyle: 'italic' }}>No tasks added yet.</p>
        )}
      </ul>
    </div>
  );
}

export default ToDo;
