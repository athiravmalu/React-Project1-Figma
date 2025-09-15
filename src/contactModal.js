import React from 'react'
import './contactModal.css'

function ContactModal({ setModal }) {
  return (
    <div className='modal-overlay'>
      <div className='formm'>
        <div className='closebutton' onClick={() => setModal(false)}>X</div>
        <h2>Contact Form</h2>

        <form> 
          <div className='form-cont'>
            <input className='em' type="text" name="name" placeholder="Name" /> 
            <input className='em' type="text" name="place" placeholder="Place" />
            <input className='em' type="email" name="email" placeholder="Email" />
            <textarea className='em' name="textarea" placeholder="Message"></textarea>
            <button className='sbmtt' type="submit">SUBMIT</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContactModal
