import React from 'react'
import './Picture.css'
import card from '../../assets/images/Skills Card.png'
import card1 from '../../assets/images/Skills Card (1).png'
import card2 from '../../assets/images/Skills Card (2).png'

function Picture() {
    const pict=[{
       pictu:card 

    },{
        pictu:card1
    },{
        pictu:card2
    }]
  return (
    <div className="pic">
                <div className="pi">


                     {
        pict.map((i)=>(
         <div className='card1'><img src={i.pictu} alt="card-image" /></div>
        ))
    }
                {/* <div className="card1">
                    <img src={card}/>
                </div>
                <div className="card2">
                    <img src={card1}/>
                </div>
                <div className="card3">
                    <img src={card2}/>
                </div> */}
                </div>
            </div>
  )
}

export default Picture
