import {laxy} from 'react'
import { BrowserRouter, Routes, Route, useNavigate} from 'react-router-dom'
import './App.css'
const Dashboard = lazy() => import('./components/Dashboard')
const  Landing = lazy() => import('./components/Landing')

function App() {

  return (
    <div>
    <BrowserRouter>
      <Appbar/>
        <Routes>
            <Route path = "/dashboard" element = {<Dashboard/>} />
            <Route path = "/" element = {<Landing/>} />
        </Routes>
    </BrowserRouter>
    </div>
  )
}

function Appbar(){
  const navigate = useNavigate();

  return <div>
      <div>
        <button onClick={() => navigate("/dashboard")}>Go to Dashboard</button>
        <button onClick={() => navigate("/")}>Go to Landing</button>
      </div>
  </div>
}

export default App
