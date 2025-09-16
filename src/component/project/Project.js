import React from 'react'
import './Project.css'
import pr1 from '../../assets/images/Gallery Card.png'
import pr2 from '../../assets/images/Component 9.png'
import pr3 from '../../assets/images/Component 10.png'
import pr4 from '../../assets/images/Component 11.png'
import pr5 from '../../assets/images/Component 12.png'
import pr6 from '../../assets/images/Component 13.png'

function Project() {

const prj=[{
    prjc:pr1
},{
   prjc:pr2
},{
    prjc:pr3
},{
    prjc:pr4
},{
    prjc:pr5
},{
    prjc:pr6
}]


  return (
   <div className="prjct">
    <div className="hd">Latest Work</div>
    <div className="grid1">



    {
        prj.map((i)=>(
         <div className='pr1'><img src={i.prjc} alt="project-image" /></div>
        ))
    }




                {/* <div className="hd">Latest Work</div>
                <div className="grid1">
                    <div className="pr1"><img src={ pr1}/></div>
                    <div className="pr2"><img src={pr2}/></div>
                    <div className="pr3"><img src={pr3}/></div>
                    <div className="pr4"><img src={pr4}/></div>
                    <div className="pr5"><img src={pr5}/></div>
                    <div className="pr6"><img src={pr6}/></div>
                </div> */}
            </div>
            </div>
  )
}

export default Project
