import React, { useState, useEffect } from "react";
import logo from "./images/sociologo2.jpeg";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import "./Home.css";
import Button from 'react-bootstrap/Button';
import { useNavigate ,Link } from 'react-router-dom';
import { MDBListGroup, MDBListGroupItem } from 'mdb-react-ui-kit';

function CreditStatement(){

    const [statement, setStatement] = useState([]);


    useEffect(() => {
        fetch("/api/creditstatement" )
          .then(response => response.json())
          .then(data => setStatement(data))
          .catch(error => console.error('Error:', error));
      }, []);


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


      <div>
      <h3>My Credit History</h3>
        {statement.map(request => (
    <MDBListGroup style={{ minWidthL: '22rem' }} light>
           <MDBListGroupItem>Date Borrowed : {request.dateBorrowing}</MDBListGroupItem>
           <MDBListGroupItem>Amount Borrowed : {request.amountBorrowing}</MDBListGroupItem>
           <MDBListGroupItem>Amount Paid : {request.currentAmountToPay}</MDBListGroupItem>
           <MDBListGroupItem>Due Date : {request.dateToPay}</MDBListGroupItem>
           <hr style={{ borderTop: '3px solid red', fontWeight: 'bold' }} />
    </MDBListGroup>

        ))}
      </div>
            
        </div>
    );
}

export default CreditStatement;