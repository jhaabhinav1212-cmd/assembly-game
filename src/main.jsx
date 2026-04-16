import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from "./header"
import Body from "./body"
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <Header />
    <Body />
  </>
)
