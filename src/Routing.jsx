


import React from 'react'
import { Route, Routes } from 'react-router-dom'

import FullScreenGaurd from './components/FullScreenGaurd'
import Terminated from './pages/Terminated'


const routing = () => {
  return (
    <Routes>
      
              
                <Route path='/'  element={<FullScreenGaurd/>} >
                      
                </Route>

       <Route path="/terminated" element={<Terminated />} />

    </Routes>
  )
}

export default routing