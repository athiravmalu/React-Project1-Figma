import React from 'react'
import './Header.css'
import { NavLink } from 'react-router-dom'
function Header() {
  const nav=[{
    id:1,
    name:"About",
    value:'/about'
  },{
    id:2,
    name:"Work",
    value:'/work'
  },{
    id:3,
    name:"Contact",
    value:'/contact'
  }]
  return (
    <div className="header">
        <NavLink to={'/'} className="hl">Logo</NavLink>
        <div className="link">
          {
            nav.map((i) =>(
                <NavLink to={i.value} className="ab" >{i.name}</NavLink>


            ))
          }
        
        {/* <div className="ab" >About</div>
        <div className="wo">Work</div>
        <div className="co">Contact</div> */}
        </div>
       
    </div>
  )
}

export default Header
