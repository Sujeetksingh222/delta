import { useState } from "react"
export default function LudoBoard()
{
    const [moves,setMoves]= useState({red: 0, green: 0, blue: 0, yellow: 0});
    const [count,setCount]= useState(0);
    let updateBlue=()=>
    {
     
        setMoves({...moves,blue: moves.blue+1});
    }
     let updateYellow=()=>
    {
     
        setMoves({...moves,yellow: moves.yellow+1});
    }

    return(
        <div>
            <p>Game Begins</p>
            <div className="board">
                <p>Blue Moves={moves.blue}</p>
                <button onClick={updateBlue} style={{backgroundColor:"blue"}}>+1</button>
                <p>Yellow Moves={moves.yellow}</p>
                <button style={{backgroundColor:"yellow"}} onClick={updateYellow}>+1</button>
                <p>Green Moves={moves.green}</p>
                <button style={{backgroundColor:"green"}}>+1</button>
                <p>Red Moves={moves.red}</p>
                <button style={{backgroundColor:"red"}}>+1</button>

            </div>
        </div>
    )
}