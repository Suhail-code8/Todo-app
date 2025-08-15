import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import './App.css'
import Navbar from "./navbar";
function App() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  function fn1(data) {
    return setText(data.target.value);
  }
  function fn2() {
   if (text.trim()!=="") {
    setList([...list, text]);
    setText("")
   }
  }
  function fn3(delindex) {
    setList(list.filter((_, index) => index !== delindex));
  }

  return (
    <React.Fragment>
      <div><Navbar /></div>
      <div className="mainbox">
         <input type="text" value={text} onChange={fn1}  className="form-control input"/>
      <button className="btn btn-dark" onClick={fn2}>Add</button>
      </div>
     <div className="list">
 <ul className="list-group">
        {list.map((val, index) => {
          return (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center items">
                 {val}
                <button className="btn btn-danger"onClick={()=>fn3(index)}>Del</button>
              </li>
            
          );
        })}
      </ul>
     </div>
     
    </React.Fragment>
  );
}

export default App;
