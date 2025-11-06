
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter,   Routes, Route } from "react-router";
import Home from "./pages/Home";
import Player from "./pages/Player";
import Question from "./pages/Question";
import Option from "./pages/Option";
import Result from "./pages/Result";
import Navigation from './Component/navigation';

function App() {
 

  return (
     <>
      <div className="App-content">
        <BrowserRouter>
        <Navigation/>
        <Routes>
           <Route path="/" element={<Home/>}/>
             <Route path="/player" element={<Player/>}/>
            <Route path="/question" element={<Question/>}/>
             <Route path="/option" element={<Option/>}/>
              <Route path="/result" element={<Result/>}/>
        </Routes>
        </BrowserRouter>
       
      </div>
     
    </>
    
  )
}

export default App
