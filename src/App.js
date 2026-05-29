import React, { useState } from "react";
import "./App.css";
function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [formData, setFormData] = useState({title: "",description: "",priority: "Medium", assigned: "", dueDate: "",stage: "To Do",});
  const [editId, setEditId] = useState(null);
  const stages = ["To Do", "In Progress", "Review", "Completed"];
  const handleChange = (e) => {
    setFormData({...formData,[e.target.name]: e.target.value,});};
  const addTask = () => {
    if (!formData.title) {
      alert("Enter Task Title");
      return;
    }
    if (editId) {
      setTasks(tasks.map((task) =>task.id === editId ? { ...formData, id: editId } : task ) );
      setEditId(null);
    } else {
      const newTask = { ...formData,id: Date.now(),};
      setTasks([...tasks, newTask]);}
  setFormData({title: "",description: "",priority: "Medium",assigned: "", dueDate: "",stage: "To Do",});};
  const deleteTask = (id) => { setTasks(tasks.filter((task) => task.id !== id)); };
  const editTask = (task) => {setFormData(task); setEditId(task.id);};
  const moveTask = (id, direction) => {
    setTasks(tasks.map((task) => {
        if (task.id === id) {
          let currentIndex = stages.indexOf(task.stage);
          let newIndex = currentIndex + direction;
          if (newIndex >= 0 && newIndex < stages.length) {
            return { ...task,stage: stages[newIndex], };
          }
        } return task;
      })
    );
  };
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||task.description.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });
  const isOverdue = (date) => {
    return new Date(date) < new Date();};
  return (
    <div className="container">
      <h1>Project & Task Management Board</h1>
      <div className="form">
        <input type="text" placeholder="Task Title" name="title" value={formData.title} onChange={handleChange}/>
        <input type="text" placeholder="Description" name="description" value={formData.description} onChange={handleChange}/>
        <input type="text" placeholder="Assigned Person" name="assigned" value={formData.assigned} onChange={handleChange} />
        <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
        <select name="priority" value={formData.priority} onChange={handleChange} >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button onClick={addTask}>{editId ? "Update Task" : "Add Task"} </button>
      </div>
      <div className="filters">
        <input type="text" placeholder="Search Tasks" value={search} onChange={(e) => setSearch(e.target.value)}/>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>
      <div className="board"> {stages.map((stage) => (
          <div className="column" key={stage}>
            <h2>{stage} ({filteredTasks.filter((task) => task.stage === stage).length})</h2>
            {filteredTasks.filter( (task) => task.stage === stage ).length === 0 ? (
              <p>No Tasks Available</p>) : (filteredTasks .filter((task) => task.stage === stage).map((task) => (
                  <div key={task.id} className={ isOverdue(task.dueDate) && task.stage !== "Completed" ? "task overdue" : "task" }>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <p> <b>Priority:</b> {task.priority}</p>
                    <p> <b>Assigned:</b> {task.assigned}</p>
                    <p> <b>Due:</b> {task.dueDate} </p>
                    <button onClick={() => editTask(task)}> Edit</button>
                    <button onClick={() => deleteTask(task.id)}> Delete </button>
                    <div>
                      <button onClick={() =>moveTask(task.id, -1)}> ←</button>
                      <button onClick={() => moveTask(task.id, 1)}>→</button>
                    </div>
                  </div>
                ))
            )}
          </div>
        ))}
      </div></div>
  );
}export default App;