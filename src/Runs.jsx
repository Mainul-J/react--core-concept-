import { useState } from "react"

export default function BatsmanRuns (){
    const batsmanStyle = {
        border:'2px solid red',
        padding: '25px',
        color:'white',
        background:'green',
    }

const btnStyle = {
    padding:'10px',
    background:'red',
    color:'green'
}

const [count , setCount] = useState(0);
const [six , setSix] = useState(0);
const [single, setSingle] = useState (0);
const [four, setFour] = useState(0);

const handleAddRuns = () =>{
    const newCount = count+1;
    const updateSingles = single+1;
    setSingle(updateSingles)
    setCount(newCount)
}

const handleAddSix = () =>{
    const newCount = count+6;
    const updateSix = six+1;
    setSix(updateSix)
    setCount(newCount)
}
const handleAddFour = () =>{
    const newCount =count+4;
    const fours = four+1;
    setFour(fours)
    setCount(newCount)
}
    return(
        <div style={batsmanStyle}>
            <div>

                <h2>Batsman : name <br />runs: {count} </h2>
                <p>sixes = {six}</p>
                <p>singles = {single}</p>
                <p>fours = {four}</p>
                
        <div>
                {
                    count >=50 && <p style={
                        {
                            padding:'10px 0 5px',
                            color:'blue'
                        }
                    }>batsman score 50</p>
                }
                {
                    count >=100 && <p style={
                        {
                            padding:'10px',
                            color:'blue'
                        }
                    }>batsman score 100</p>
                }
                
        </div>


            </div>
            <div style={{
                display:"flex",
                justifyContent:"center",
                gap:'10px'
            }}>
            <button onClick={handleAddRuns} style={btnStyle}>single</button>
            <button onClick={handleAddFour} style={btnStyle}>four</button>
            <button onClick={handleAddSix} style={btnStyle}>six</button>
            </div>
        </div>
    )

}