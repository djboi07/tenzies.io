import { Die } from "./Die";
import { nanoid } from "nanoid";
import { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import "./App.css";

function App() {
  const [dice, setDice] = useState(()=>generateDice())
  function generateDice(){
    return new Array(10)
    .fill(0)
    .map(() =>({
      value:Math.ceil(Math.random()*6),
      isHeld:false,
      id: nanoid(),
    }))
  }
  const diceElements=dice.map((dieObj)=>(
    <Die key={dieObj.id} {...dieObj} hold={() => hold(dieObj.id)}/>
  ))
  const gameWon = dice.every(die => die.isHeld &&
    dice.every(die => die.value===dice[0].value)
  ) 
  const buttonRef=useRef(null)
  useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
        }
    }, [gameWon])
  function hold(id){
    setDice((prevDice)=>prevDice.map(die => (
      die.id===id ? {...die ,isHeld:!die.isHeld} : die
    )))
  }
  function handleRoll(){
    if (!gameWon){
      setDice(prevDice=>prevDice.map(die=>(
        die.isHeld?
          die:
          {...die, value:Math.ceil(Math.random()*6)}
      )))
    }
    else{
      setDice(generateDice())
    }
  }

  return (
    <main>
      {gameWon && <Confetti/>}
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls</p>
      <div className="dice-container">
        {diceElements}
      </div>
      <button className="next-step" onClick={handleRoll} ref={ buttonRef}>
        {gameWon?"Next Game":"Roll die"}
      </button>
    </main>
  );
}

export default App;
