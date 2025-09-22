import React, { useState } from 'react'

const Home = () => {
 const [car,setCar]=useState({
  color:"black",
  year:2025,
  brand:"BMW"
 });

 const update=()=>{
  setCar(previousState=>{
    return{...previousState ,color:"white"}
  })
 }
  return (
    <div>
      {car.brand}
      <br />
      {car.year}
      <br />
      {car.color}
      <br />
      <button onClick={update}>set new value</button>
    </div>
  )
} 

export default Home;