import React, { useState, useEffect } from "react";
import logo from "./images/sociologo2.jpeg";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import "./Home.css";
import Button from 'react-bootstrap/Button';

import { useNavigate ,Link } from 'react-router-dom';

function Dashboard(){
    const navigate = useNavigate();
const [data2 , setData] = useState({
    maxAmountToBorrow : 0,
    amountOwing : 0,
    socioLevel : "",
    dueDate : "",
    collateral : ""

});

const handleClick = () =>{
    navigate("/advance");
}
    useEffect(() => {
        // Fetch data from the server here
        fetchData();
      }, []);
    
      const fetchData = async () => {
        try {
          const response = await fetch("/api/dashboard");
          const data = await response.json();
          console.log("Data(collateral) received:", data.collateral);
          // Update state or perform any other necessary actions with the received data
          setData(prevData => ({
            ...prevData,
            maxAmountToBorrow: data.maxAmountToBorrow,
            amountOwing : data.amountOwing,
            socioLevel : data.socioLevel,
            dueDate : data.dueDate,
            collateral : data.collateral
          }));
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };


    return(
    <div>

<Navbar bg="light" variant="light">
        <Container>
          <Navbar.Brand href="#home"><img
               src={logo}
              width="30"
              height="30"
              className="d-inline-block align-top"
              alt="React Bootstrap logo"
          /></Navbar.Brand>
          <Nav className="me-auto">
          <Nav.Link as={Link} to="/dashboard">Home</Nav.Link>
          <Nav.Link as={Link} to="/advance">Get advance</Nav.Link>
          <Nav.Link as={Link} to="/creditstatement">Statement</Nav.Link>
          <Nav.Link as={Link} to="/content">Content</Nav.Link>
          </Nav>
        </Container>
      </Navbar>


        <div class="outer-div">
        <p>SocioLevel: {data2.socioLevel}</p>
            <div class="inner-div">
            <h6 className="dash">Amount Owing R{data2.amountOwing}</h6>
            <h6 className="dash">Due Date  :{data2.dueDate}</h6>
            <p className="dash-2">maximum amount to borrow R{data2.maxAmountToBorrow}</p>
            <p className="dash-3">Your collateral Fund is R{data2.collateral}</p>
            </div>
            <Button variant="danger" className="button" onClick={handleClick}>
                Get advance
           </Button>
          
        </div>

    </div>
    );
}

export default Dashboard;