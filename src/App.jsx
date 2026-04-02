import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./admin/admin"
import Client from "./client/client"
import "./index.css"

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Client/>}/>
        <Route path="/admin/*" element={<Admin/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
