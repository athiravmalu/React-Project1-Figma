import React from 'react'
import './Banner.css'
import bannerImage from '../../assets/images/HeaderImage 1 (1).png'


function Banner(props) {
  return (
    <div className="banner">
        <div className="leftbanner">
            <div className="bi">Branding|image making</div>
        <div className="vi">Visual Designer</div>
        <div className="pp">This is a template Figma file,turned into code using Anima.Learn more at AnimaApp.com</div>
        <button className="btn" onClick={()=>props.setModal(true)}>Contact</button>
        
        </div>
        <div className="rightbanner">
        <img src={bannerImage} alt="banner-0image" />
        </div>
        
        </div>
  )
}

export default Banner
