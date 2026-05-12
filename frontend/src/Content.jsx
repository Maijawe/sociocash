import React, { useState, useEffect } from "react";
import logo from "./images/sociologo2.jpeg";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import "./Home.css";
import Button from 'react-bootstrap/Button';
import { useNavigate ,Link } from 'react-router-dom';
import { MDBListGroup, MDBListGroupItem } from 'mdb-react-ui-kit';

function Content(){

    const [videos, setVideos] = useState([]);


    useEffect(() => {
        fetch("/api/youtube" )
          .then(response => response.json())
          .then(data => setVideos(data))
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


      <h3>Videos For Financial Education</h3>
        {videos.map(video => (
    <MDBListGroup style={{ minWidthL: '22rem' }} light>
           <MDBListGroupItem>Title : {video.title}</MDBListGroupItem>
           <MDBListGroupItem>Description : {video.description}</MDBListGroupItem>
           <a href={video.link}>Click here To Watch</a>
           <hr style={{ borderTop: '3px solid red', fontWeight: 'bold' }} />
    </MDBListGroup>

        ))}




    </div>
    );
}

export default Content;