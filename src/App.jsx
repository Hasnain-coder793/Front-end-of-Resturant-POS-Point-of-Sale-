import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Home, Auth, Orders, Tables,Menu } from "./assets/pages"
import Header from "./assets/components/shared/Header"

function App() {
 

  return (
    <>
     <Router>
      <Header />
     <Routes>
      <Route path="/" element ={<Home />}/>
      <Route path="/auth" element ={<Auth />}/>
      <Route path="/orders" element ={<Orders />}/>
      <Route path="/tables" element ={<Tables />}/>
      <Route path="/menu" element ={<Menu />}/>
      <Route path="*" element={<div>Not Found</div>} />
      
     </Routes>
     </Router>
    </>
  )
}

export default App
