import React from 'react'
import './Logo.css'
import logoImage from '../../assets/images/Group 5334 (1).png'
import logoImage1 from '../../assets/images/nike.png'
import logoImage2 from '../../assets/images/image 2 (Traced).png'
import logoImage3 from '../../assets/images/image 5 (Traced).png'
import logoImage4 from '../../assets/images/image 7 (Traced).png'

function Logo() {


const logo=[{
    logoimage:logoImage
},
{
    logoimage:logoImage1
},{
      logoimage:logoImage2
} ,
{
      logoimage:logoImage3
},
{
      logoimage:logoImage4
}

]

  return (
    <div  className="log">



        {
            logo.map((i) =>(
                 <div className="img1"><img src={i.logoimage} alt="logo-image"  /></div>


            ))

        }

            {/* <div className="img1"><img src={logoImage} /></div>
            <div className="img2"><img src={logoImage1}/></div>
            <div className="img3"><img src={logoImage2}/></div>
            <div className="img4"><img src={logoImage3} /></div>
            <div className="img5"><img src={logoImage4} /></div> */}
            </div>
  )
}

export default Logo
