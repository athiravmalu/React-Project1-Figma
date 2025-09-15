import logo from './logo.svg';
import './App.css';
import Header from './component/Header/Header';
import Banner from './component/Banner/Banner';
import Logo from './component/Logo/Logo';
import Picture from './component/Picture/Picture';
import Project from './component/project/Project';
import Testmonial from './component/Testmonial/Testmonial';
import Last from './component/Last/Last';
import {Route, Routes,BrowserRouter} from 'react-router-dom'
import About from './Pages/About';
import Work from './Pages/Work';
import Contact from './Pages/Contact';
import Home from './Pages/Home';
import { Navigate } from 'react-router-dom';

function App() {
  return (
  <>
  <BrowserRouter>
  <Header />
  <Routes>
    <Route path='*' element={<Navigate to='/home' />} />
    <Route path='/' element={<Home />}></Route>
    <Route path='/about' element={<About />}></Route>
    <Route path='/work' element={<Work />}></Route>
    <Route path='/contact' element={<Contact />}></Route>
    

  </Routes>
  </BrowserRouter>

   
  </>
  );
}

export default App;
