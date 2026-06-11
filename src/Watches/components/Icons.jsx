import React from 'react'
import {Laptop,Smartphone,Tablet,Monitor} from "lucide-react"

const Icons = () => {
  return (
    <div style={{display:"flex",gap:"10px",marginLeft:"46%"}}>
      <Monitor size={30}/>
      <Laptop size={30}/>
      <Tablet size={30}/>
      <Smartphone size={30}/>      
    </div>
  )
}

export default Icons

