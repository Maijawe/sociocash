import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./App.css";
import logo from "./images/sociologo2.jpeg";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Dashboard from "./Dashboard"

function HomePage() {
  const navigate = useNavigate();

  const [qualificationStatus, setQualificationStatus] = useState("");

  useEffect(() => {
    // Fetch data from the server here
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("/api/auth");
      const data = await response.json();
      console.log("Data received:", data);
      // Update state or perform any other necessary actions with the received data
      setQualificationStatus(data.qualificationStatus); // Assuming the qualificationStatus property is present in the received data
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  if (qualificationStatus === "in-process") {
    return (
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
          </Nav>
        </Container>
      </Navbar>


      <div className="in-process">
        <h1 className="header">In-Process</h1>
        <p>
            Your application is still being processed . Please log in again after 20 minutes
            to request your first advance .
        </p>
      </div>
      <div className="loading-circle"></div>
      </div>
    );
  } else if (qualificationStatus === "decline") {
    return (
      <div>
        <h1>Declined</h1>
        <p>We regret to inform that you do not qualify to become a sociocash
        Client due to your affordability analysis</p>
      </div>
    );
  } else if (qualificationStatus === "qualified") {
  navigate("/dashboard");
  } else {
    return null; // Return null when the qualificationStatus is not yet received or doesn't match any expected values
  }
}

export default HomePage;
