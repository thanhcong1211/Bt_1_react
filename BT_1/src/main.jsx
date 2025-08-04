import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Header from './Page/Haeder'
import Banner from './Page/Banner'
import Body from './Page/Body'
import Footer from './Page/Footer'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <Body/>
    <Footer/> 
  </StrictMode>,
)
