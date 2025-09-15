import React, { useState } from 'react'
import Banner from '../component/Banner/Banner'
import Logo from '../component/Logo/Logo';
import Picture from '../component/Picture/Picture';
import Project from '../component/project/Project';
import Testmonial from '../component/Testmonial/Testmonial';
import Last from '../component/Last/Last';
import ContactModal from '../contactModal'

function Home() {
  const [modal, setModal] = useState(false)

  return (
    <div>
     
      {modal &&<ContactModal setModal={setModal} />}
      
      <Banner setModal={setModal}/>
      <Logo />
      <Picture />
      <Project />
      <Testmonial />
      <Last />
    </div>
  )
}

export default Home
