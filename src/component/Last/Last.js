import React from 'react'
import './Last.css'
import link from '../../assets/images/Social Links.png'

function Last() {
  return (
    <div class="last">
                
                  <div class="lastt">
                    <span>Lets Works Together</span>
                     
                        <div class="symbol">
                          
                 <div class="hddd">This is a  template figma,turned into code using Anima,learn more at Anima APP.com this is a  template figma file,turned into code using anima.Learn more at animaAPP.com
                 </div>
        <div class="links"><img src={link} alt="last-image" /></div>
                        </div>
                    
                     </div>
                
                <div class="form">
                    <input class="nm" type="name" placeholder="name"/>
                    <input class="eml" type="email" placeholder="email"/>
                    <button class="sbmt">submit</button>
                    </div>
                   
                    
            </div>
  )
}

export default Last
