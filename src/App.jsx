import './App.css'
import BatsmanRuns from './Runs'
import Counter from './Count'
function App() {

  function handleClick() {
    alert('clicked...')
  }

  const handleClick3 = () =>{
    alert('click 3')
  }
  const handleAdd = (num) =>{
    const newNum = num+10
    alert(newNum)
  }

  return (
    <>
      <BatsmanRuns></BatsmanRuns>

      <Counter></Counter>

      <h1 className='head'>Part 2 Of react core concept</h1>
      <div style={{
        display:'flex',
        gap:'10px',
        justifyContent:'center'
      }}>
        {/* <h1>hi</h1> */} 
        <button onClick={handleClick}>Click me</button>
        <button onClick={function handleClick2(){
          alert('click2')
        }}>Click 2</button>

        <button onClick={handleClick3}>Click 3</button>
        <button onClick={()=>alert('click4')}>Click 4</button>
        <button onClick={()=>handleAdd(10)}>Click 4</button>
      </div>
    </>
  )
}

export default App
