import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus } from "lucide-react";
import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";
import "./app.css";

function App() {
  const iconSize =16
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    const newTask = { ...task, id: uuidv4() };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "" });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    // TODO
    // Hints: nou itilize fonksyon filter nou ka itilize fonksyon findIndex, Nou ka itilize fonksyon find
     const index = taskList.findIndex((t) => t.id === id);

  const newList = [...taskList];
  newList[index].isComplete = true;

  setTaskList(newList);
  }

  return (
    <>
      <form className="formulaire">
        <input
          className="inputdesign"
          type="text"
          name="title"
          placeholder="Enter task"
          onChange={handleChange}
          value={formData.title}
        />
        <input 
          className="inputdesign"
          type="text"
          name="desc"
          placeholder="Enter task description"
          onChange={handleChange}
          value={formData.desc}
        />
        <button type="button" onClick={() => add(formData)} id="buttonA">
          <Plus color="green" size={iconSize} /> Ajouter
        </button>
      </form>

      <div className="todo">
        <h2 >To do</h2>
        <ul>
          {taskList.map((task, index) => (
            <li key={index}>
              <p>{task.title}</p>
              <p>{task.desc}</p>
              <button onClick={() => deleteTask(task.id)} className="butt">
                <Trash color="red" size={iconSize} />
                Delete
              </button>
              {/* Update button sa poul ka deklanche fonksyon konplete a */}
              <button onClick={() => complete(task.id)} className="butt">
              <CheckCircle color="green" size={iconSize} />
               Complete
              </button>
              <button className="butt">
                <CheckCircle color="green" size={iconSize} />
                Complete
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="completed">
        <h2>Completed</h2>
        {/* TODO
        afiche tout tach ki konplete yo
        hint: itilize filter sou champ isComplete
        */}
        <ul>
  {taskList
    .filter((task) => task.isComplete)
    .map((task, index) => (
      <li key={index}>
        <p>{task.title}</p>
        <p>{task.desc}</p>
      </li>
    ))}
</ul>
      </div>
    </>
  );
}

export default App;
