import { useEffect, useState } from "react";
import "./style.css";

export default function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    const myTask = localStorage.getItem("tasks");
    return myTask ? JSON.parse(myTask) : [];
  });
  useEffect(
    () => localStorage.setItem("tasks", JSON.stringify(tasks)),
    [tasks]
  );
  return (
    <div className="container">
      <Logo />
      <Form
        input={input}
        setInput={setInput}
        tasks={tasks}
        setTasks={setTasks}
      />
      <List tasks={tasks} setTasks={setTasks} />
    </div>
  );
}
function Logo() {
  return <h1 className="logo">To Do List 🖊️📋</h1>;
}

function Form({ input, setInput, tasks, setTasks }) {
  function handleSubmit(e) {
    e.preventDefault();
    if (!input) {
      alert("you must write something");
      return;
    }

    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  }
  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Write Something"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
function List({ tasks, setTasks }) {
  function ClearAll() {
    setTasks([]);
  }
  return (
    <div className="list">
      {tasks.map((task, i) => (
        <Task task={task} key={i} tasks={tasks} setTasks={setTasks} />
      ))}
      {tasks.length > 0 && (
        <button onClick={ClearAll} className="clear-btn">
          Clear All
        </button>
      )}
    </div>
  );
}

function Task({ task, tasks, setTasks }) {
  function handleDelete() {
    setTasks(tasks.filter((el) => task !== el));
  }

  function Toggledone() {
    setTasks(
      tasks.map((el) =>
        el.text === task.text ? { ...el, completed: !el.completed } : el
      )
    );
  }
  return (
    <div className="task">
      <input type="checkbox" onChange={Toggledone} checked={task.completed} />
      <span className={task.completed ? "task-text done" : "task-text"}>
        {task.text}
      </span>
      <span onClick={handleDelete} className="delete">
        ❌
      </span>
    </div>
  );
}
