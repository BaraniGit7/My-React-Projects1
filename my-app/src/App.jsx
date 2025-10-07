import { useState } from "react";
import './App.css'
function App() {
  const [lists, setLists] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editList, setEditList] = useState(null);
  const [editText, setEditText] = useState("");
  
  const handleAddTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      setLists([
        ...lists,
        {
          id: Date.now(),
          text: inputValue,
        },
      ]);
      setInputValue("");
    }
  };

  const handleDeleteTask = (id) => {
    setLists(lists.filter((myList) => myList.id !== id));
  };

  const handleEditTask = (myList) => {
    setEditList(myList.id);
    setEditText(myList.text);
  };

  const handleSaveTask = (myList) => {
    setLists(
      lists.map((item) =>
        item.id === myList.id ? { ...item, text: editText } : item
      )
    );
    setEditList(null);
    setEditText("");
  };

  return (
    <div>
      <h2 className="title">ToDo List</h2>
      <form  onSubmit={handleAddTask}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add the text here"
        />
        <button className="add" type="submit">Add</button>
      </form>

      <ul>
        {lists.map((myList) => (
          <li key={myList.id}>
            {editList === myList.id ? (
              <>
                <input 
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button className="edit" onClick={() => handleSaveTask(myList)}>Save</button>
              </>
            ) : (
              <>
                <span>{myList.text}</span>
                <button   className="edit" onClick={() => handleEditTask(myList)}>Edit</button>
                <button className="delete"  onClick={() => handleDeleteTask(myList.id)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

