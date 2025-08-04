import { useState } from 'react'
import './App.css'
import ProfileCard from './components/profileCard.jsx';

import thatoImage from './assets/thato.jpg'
import johnImage from './assets/john.jpg'

function App() {
  return (
    <>
      <div className='App'>
        <h1>Team members</h1>

        <ProfileCard
          name = "Thato"
          title = "intern"
          image ={thatoImage}
          bio = "thato@vodamail.co.za"
        />
         <ProfileCard
          name = "John"
          title = "project manager"
          image ={johnImage}
          bio = "John@yahoo.com"
        />
       
      </div>
    </>
  )
}

export default App
