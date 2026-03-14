import { useState } from "react";
export default function StuffForm({ onAddStuff}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  function handleName(e){
    const name= e.target.value ;
    setName(name) ;
  }
  function handlePrice(e){
    const price= e.target.value ;
    setPrice(price) ;
  }
  function handleSubmit(e){
    e.preventDefault();
    // Here you would typically call the onAddStuff prop with the new stuff data
    const newStuff= { 
    name: name,
      price: Number(price),
    };

    onAddStuff(newStuff);
    setName("");
    setPrice("");
  }
  


  
  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" value={name}
      onChange={handleName} />

      <p>Stuff price</p>
      <input type="search" placeholder="15" value={price}
      onChange={handlePrice} />

      <button >Add Stuff</button>
    </form>
  );
}
