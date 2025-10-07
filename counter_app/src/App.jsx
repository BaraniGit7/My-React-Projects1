import { useState } from "react";
import './App.css'
function counterApp(){
  const [count,setcount] =useState(0)
  const increase = () =>
    {
setcount(previouscount => previouscount+1);
    };
    const  decrease=()=>{
     setcount(previouscount => previouscount-1);
    }
    const reset = ()=>{
        setcount(0);}
    return(
     <div className="app">
      <div className="title"> Counter App</div>
      <div className="app1">
      <p className="par">{count}</p>
    <button onClick={increase} className="inc">Increase ( + ) </button>
    <button onClick={decrease} className="dec">Decrease( - ) </button>
    <button onClick={reset}className="res">Reset( ) </button></div></div>
    );
  }
  export default counterApp