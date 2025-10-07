import { createRoot } from "react-dom/client";
import { useReducer } from "react";
import './App.css';
const initialscore=[
  {
    id:1,
    score:0,
    name:"Barani"
  },
  {
    id:2,
    score:0,
    name:"kumar"
  ,
},
{
  id:3,
  score:0,
  name:"virat"
},
{
  id:4,
  score:0,
  name:"dhoni"
},
];
const reducer=(state,action)=>{
  switch (action.type){
    case "INCREASE":
      return state.map((player)=>{
        if(player.id==action.id){
          return {
            ...player,score:player.score+1
          }

        }
        else
          return player;
                })
                default :
                return state;
  }
};
function Score(){
  const [score,dispatch]=useReducer(reducer,initialscore)
  const handleINCREASE=(player)=>{
    dispatch({
      type:"INCREASE", id:player.id
    });

  };
  return(
  <>
  {score.map((player)=>(
<div key={player.id}>
  <label>
    <input type="button" onClick={
      ()=> handleINCREASE(player)} value={player.name}
    />{
      player.score
    }
  </label>
</div>
  ))}
  </>
)}
createRoot(document.getElementById('root')).render(
  <Score/>
)