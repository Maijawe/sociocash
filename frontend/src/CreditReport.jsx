import React, { useState, useEffect } from "react";
import logo from "./images/sociologo2.jpeg";
import { Navbar, Container, Nav } from 'react-bootstrap';
import "./Home.css";
import Button from 'react-bootstrap/Button';
import ReactGA from 'react-ga';
import Form from 'react-bootstrap/Form';
import { useNavigate ,Link } from 'react-router-dom';

function CreditReport(){
    const navigate = useNavigate();

const [details , setDetails] = useState({
    name : "",
    surname : "",
    idNumber :"",
    cellNumbers : "",
    email : ""
});

const handleInputChange = (event) =>{
    const { name, value } = event.target;
    setDetails((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
}

const handleSubmit = async(event) =>{
    event.preventDefault();

    ReactGA.event({
        category: 'Button',
        action: 'Click',
        label: 'creditReport Button Clicked',
      });

      if(details.name ==="" || details.surname ===""){
        alert("You haven't entered name or surname");
      }
      else if(details.idNumber ==="" || details.cellNumbers ===""){
        alert("You haven't entered id Number or contacts");
      }
      else if(details.email ===""){
        alert("You haven't entered email");
      }
      else{
                  //submit to server
            try {
                const response = await fetch('/api/creditreport', {
                method: 'POST',
                                  
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify(details),
                });
                const data = await response.json();
                if(response.ok){
                    console.log('Data submitted successfully:', data);
                    alert(data.message);
                    navigate("/");
                    }
                    else if(!response.ok){
                        alert("credit report request failed ");
                         }
                             
                                
                  } catch (error) {
                                console.error('Error submitting data:', error);
                                alert(error);
                              }   


      }
}


    return(
        <div>

<div className="advance">
        <h3>Get Your Credit Report From TransUnion</h3>
        <h3>Price : R70</h3>

        <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>ID NUMBER</Form.Label>
        <Form.Control type="text" name="idNumber" className="input" value={details.idNumber} onChange={handleInputChange}  placeholder="Enter your idNumber" />
        <Form.Text className="text-muted">
          Do not enter any symbols.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" name="name" value={details.name} onChange={handleInputChange} className="input"   placeholder="Enter your name" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Surname</Form.Label>
        <Form.Control type="text" name="surname" className="input" value={details.surname} onChange={handleInputChange}  placeholder="Enter your surname" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Contacts</Form.Label>
        <Form.Control type="tel" className="input" name="cellNumbers" value={details.cellNumbers} onChange={handleInputChange}  placeholder="Enter contact details" />
        <Form.Text className="text-muted">
          enter numbers in this format +27 68 985 4637.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" className="input" name="email" value={details.email} onChange={handleInputChange}  placeholder="Enter your email" />
      </Form.Group>

        <Button variant="danger" type="submit" className="butt">
        Submit
      </Button>
      

      </Form>
      </div>
        
        </div>
    );
}
export default CreditReport;