import React, { useState } from 'react'
import './Contact.css'
import { NavLink } from 'react-router-dom'

function Contact() {
  const[visible,setVisible]=useState(true)
  const close=() =>{
    setVisible(false)
  }
  return (
    visible&&(
    <div className='formm'>
      <NavLink to={'/'} className='closebutton' onClick={close}>X</NavLink>
        <h2>Contact Form</h2>
    <form> 

        <div className='form-cont'>
        <input className='em' type="text" name="name" placeholder="Name" /> 
        <input className='em' type="text" name="place" placeholder="Place"></input>
        <input className='em' type="email" name="email" placeholder="Email"></input>
        <input className='em' type="textarea" name="textarea" placeholder="Textarea"></input>
        <button className='sbmtt' type="submit" value="submit">SUBMIT</button>
        </div>
        
    </form>
    </div>
  )
)
}

export default Contact
