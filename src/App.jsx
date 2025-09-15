import { useState } from "react";
import "./App.css";
// state for text and list
function App() {
  /* const fruits = ["apple", "bannana", "cherry"]
  const [index, setIndex] = useState(0)

  const nextFruit () => {
    setIndex(prev => prev +1)
  } */
  /* const [count, setCount] = useState(0); */

  /* const handleIncrease = () => {
    setCount(count + 1); // can use prev
  }; */

  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  // checks if there is anything in text and replaces lists with a new array containging the old array + text
  const uppdateList = () => {
    if (text.trim() !== "") {
      setList((prevList) => [...prevList, text]);
      setText("");
    }
  };

  return (
    <>
      {/* <h3>{count}</h3>
      <button onClick={handleIncrease}>increace</button>
      <button onClick={() => setCount(count - 1)}>decrease</button> */}
      <input
        value={text}
        type="text"
        onChange={(e) => setText(e.target.value)}
      />{" "}
      <button onClick={uppdateList}>Add</button>
      <ul>
        {list.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
