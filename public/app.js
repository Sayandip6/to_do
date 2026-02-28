const { useState, useEffect } = React;

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');


  // browser storage handler 🤓
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);
  
// rerender after refresh ahh element 😩
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  function onAdd(e) {
    e.preventDefault();
    if (!text.trim()) return;
    
    setTodos([...todos, { 
      id: Date.now(), 
      text: text.trim(), 
      completed: false 
    }]);
    setText('');
  }

   // 2nd toggle task to browser storage T-T
  function toggle(todo) {setTodos(
  todos.map(t =>
    t.id === todo.id
      ? { ...t, completed: !todo.completed }
      : t
  )
); }


  // filter
  
  function remove(id) {
    setTodos(todos.filter(t => t.id !== id));
  }


  return (
    <div>
      <h1>My To Dos</h1>
      <form className="todo-form" onSubmit={onAdd}>
        <input 
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Add a task" 
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 && <li className="muted">No todos yet.</li>}
        {todos.map(t => (
          <li key={t.id} className="todo-item">
            <input 
              type="checkbox" 
              checked={t.completed} 
              onChange={() => toggle(t)} 
            />
            <span className={t.completed ? 'completed' : ''}>{t.text}</span>
            <button className="del" onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


ReactDOM.createRoot(document.getElementById('root')).render(<App />);
