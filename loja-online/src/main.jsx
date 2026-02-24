import { StrictMode } from 'react'
import { StoreProvider } from './context/storeContext.jsx'
import { BrowserRouter } from "react-router-dom"
import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <StoreProvider>
          <CartProvider>
              <App />
          </CartProvider>
      </StoreProvider>
 </BrowserRouter>
)
