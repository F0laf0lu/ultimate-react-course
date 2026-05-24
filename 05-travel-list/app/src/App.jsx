import { useState } from 'react'
import './App.css'

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: true },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "Charger", quantity: 12, packed: false },
];

function Logo(){
  return(
    <h1>LOGO</h1>
  )
}

function PackingList(){
  return(
    <div className='list'>
      <ul>
        {initialItems.map((item)=>(
          <Item item={item} key={item.key}/>
        ))}
      </ul>
    </div>
  )
}

function Item({item}){
  return(
    <li>
      <span style={item.packed ? {textDecoration:"line-through"} : {}}>
        {item.quantity} {item.description}
        </span>
      <button>❌</button>
    </li>
  )
}

function Form(){

  const [description, setDescription] = useState("")
  const [quantity, setQuantity] = useState(1)

  if (!description) return;

  function handleSubmit(e){
    e.preventDefault();
    const newItem = {description, quantity, packed:false, id:Date.now()}
    console.log(newItem)

    setDescription("");
    setQuantity(1);
  }

  return(
    <form className='add-form' onSubmit={handleSubmit}>
      <h3>What do you need for your trip ? </h3>
      <select name="" id="" value={quantity} onChange={(e)=> setQuantity(Number(e.target.value))}>
        {
          Array.from({length:20}, (_, i) => i + 1).map((num)=> (
            <option value={num} key={num}> {num} </option>
          ))
        }
      </select>
      <input 
        type="text" 
        value={description} 
        placeholder="Item...." 
        onChange={(e)=>(setDescription(e.target.value))} />
      <button>Add</button>
    </form>
  )
}
function Stats(){
  return(
    <footer className="stats">
      You have X items on your list. Yo have packed (X%)
    </footer>
  )
}




function App() {

  return (
    <div className='app'>
      <Logo/>
      <Form/>
      <PackingList/>
      <Stats/>
    </div>
  )
}

export default App
