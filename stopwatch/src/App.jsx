import { useState,useEffect,useRef } from "react"
import './App.css'
function stopWatch(){
  const[time,setTime]=useState(0);
  const[IsRunning,setIsRunning]=useState(false);
  const timeRef=useRef(null);

  useEffect(()=>{
    if(IsRunning){
      timeRef.current=setInterval(()=>{
        setTime(previoustime=>previoustime+10);
      },10);
    }
    else{
      clearInterval(timeRef.current)
    }
    return ()=>
      clearInterval(timeRef.current)
    
  },[IsRunning])

const start=()=>{

    setIsRunning(true);
}
const stop=()=>{
  setIsRunning(false);
}
const reset=()=>
{
  clearInterval(timeRef.current);
  setTime(0);
  setIsRunning(false);
}
const formatTime=(ms)=>{
  const minutes = String(Math.floor(ms / 60000)).padStart(2, "0");
    const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
    const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
    return `${minutes}:${seconds}:${milliseconds}`;

};
return (
  <>
  <div className="app">
  <div className="stop">StopWatch</div>
  <div className="time">{formatTime(time)}</div>
  <div className="button-column">
<button onClick={start}>start</button>
<button onClick={stop}>stop</button>
<button onClick={reset}>Reset</button>
  </div></div></>
)
}
export default stopWatch 