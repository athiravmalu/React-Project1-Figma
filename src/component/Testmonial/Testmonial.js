import React from 'react'
import './Testmonial.css'
import te1 from '../../assets/images/Testimonial Card (1).png'
import te2 from '../../assets/images/Testimonial Card (1).png'
import te3 from '../../assets/images/Testimonial Card (1).png'
import te4 from '../../assets/images/Testimonial Card (1).png'
import te5 from '../../assets/images/Testimonial Card (1).png'
import te6 from '../../assets/images/Testimonial Card (1).png'


function Testmonial() {
    const testmon=[{
        test:te1
    },{
        test:te2
    },{
        test:te3
    },{
        test:te4
    },{
        test:te5
    },{
        test:te6
    }]
  return (
   <div class="testmonial">
                <div class="test">Testmonial</div>
                <div class="grid2">

{
                    testmon.map((i)=>(
                        <div className="te1"><img src={i.test} alt="testmonial-image" /></div>

                    ))
}
                {/* <div class="te1"><img src={te1}/></div>
                <div class="te1"><img src={te2}/></div>
                <div class="te1"><img src={te3}/></div>
                <div class="te1"><img src={te4}/></div>
                <div class="te1"><img src={te5}/></div>
                <div class="te1"><img src={te6 }/></div> */}
            </div>

            </div>
  )
}

export default Testmonial
