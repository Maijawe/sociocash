import React , {useEffect} from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga';
import './index.css';
import Register from "./Register";
import Login from "./Login";
import HomePage from "./HomePage.jsx";
import Dashboard from "./Dashboard";
import Advance from "./Advance.jsx";
import ForgotPassword from "./ForgotPassword.jsx";
import CreditStatement from "./CreditStatement.jsx";
import CreditReport from "./CreditReport.jsx";
import Content from "./Content.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function App() {

 

  useEffect(() => {
    ReactGA.initialize('G-ZS4BNM6ETS'); // Replace with your Measurement ID
    ReactGA.pageview(window.location.pathname);
  }, []);


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}>          
        </Route>
        <Route path="/register" element={<Register/>}></Route>
        <Route path="/homepage" element={<HomePage/>}></Route>
        <Route path="/dashboard" element={<Dashboard/>}></Route>
        <Route path="/advance" element={<Advance/>}></Route>
        <Route path="/forgotpassword" element={<ForgotPassword/>}></Route>
        <Route path="/creditstatement" element={<CreditStatement/>}></Route>
        <Route path="/creditreport" element={<CreditReport/>}></Route>
        <Route path="/content" element={<Content/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
