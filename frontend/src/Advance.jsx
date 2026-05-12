import React, { useState, useEffect } from "react";
import logo from "./images/sociologo2.jpeg";
import { Navbar, Container, Nav } from 'react-bootstrap';
import "./Home.css";
import Button from 'react-bootstrap/Button';
import ReactGA from 'react-ga';
import Form from 'react-bootstrap/Form';
import { useNavigate ,Link } from 'react-router-dom';

function Advance(){
const navigate = useNavigate();


    const [data2 , setData] = useState({
        howMuch : 0,
        contacts : ""
    });

    const handleInputChange = (event) =>{
        const { name, value } = event.target;
        setData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }));
    }

    const [selectedOption, setSelectedOption] = useState('');

    const handleOptionChange = (event) => {
      const value = event.target.checked ? event.target.value : '';
      setSelectedOption(value);
  
      // If option2 is selected, uncheck option1
      if (value === 'option2') {
        setSelectedOption('');
      }
    };
    

    const [selectedAccount, setSelectedAccount] = useState('');

    const handleAccountChange = (event) => {
      const value = event.target.value;
      setSelectedAccount(value);
    };

 

    const handleSubmit = async(event) =>{
      event.preventDefault();

      ReactGA.event({
        category: 'Button',
        action: 'Click',
        label: 'GetAdvance Button Clicked',
      });



      if (data2.howMuch === 0){
        alert("enter how Much you want");
      }
      else if(!data2.howMuch){
        alert("Enter a valid number on how Much");
      }
      else if(data2.contacts ===""){
        alert("enter contact details");
      }
      else if (!data2.contacts){
        alert("enter valid contacts");
      }

      else {
        const formData = {};
        formData.howMuch = data2.howMuch;
        formData.contacts = data2.contacts;
        formData.paymentType =  selectedOption ; 




         if(selectedOption ==="bank"){
          formData.accType = selectedAccount
          
          }

          //submit to server
          try {
            const response = await fetch('/api/getAdvance', {
                method: 'POST',
                          
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
              });
                  const data = await response.json();
                    if(response.ok){
                      console.log('Data submitted successfully:', data);
                      alert(data.message);
                      navigate("/dashboard");
                  }
                    else if(!response.ok){
                      alert("advance request failed ");
                 }
                     
                        
          } catch (error) {
                        console.error('Error submitting data:', error);
                        alert(error);
                      }
       

      }
    }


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

      <div className="advance">
        <h3>Get Advance</h3>

        <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>How Much</Form.Label>
        <Form.Control type="number" name="howMuch" className="input" value={data2.howMuch} onChange={handleInputChange} placeholder="Enter only number without currency symbols" />
        <Form.Text className="text-muted">
          Do not enter any symbols.
        </Form.Text>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Contacts</Form.Label>
        <Form.Control type="tel" className="input" name="contacts" value={data2.contacts} onChange={handleInputChange} placeholder="Enter contact details" />
        <Form.Text className="text-muted">
          enter numbers in this format 068 985 4637.
        </Form.Text>
      </Form.Group>
      <Form.Check // prettier-ignore
        type="switch"
        id="bank"
        label="Deposit into my capitec account"
        className="switches"
        value="bank"
        onChange={handleOptionChange}
        checked={selectedOption === 'bank'}
      />
      {console.log(selectedOption)}
       <Form.Check // prettier-ignore
        type="switch"
        id="cashSend"
        label="Use cashSend"
        className="switches"
        value="cashSend"
        onChange={handleOptionChange}
        checked={selectedOption === 'cashSend'}
      />
      {selectedOption === "bank" && (
        <div>
        <label>Select Account Type:</label>
      <select value={selectedAccount} onChange={handleAccountChange}>
        <option value="current">Current Account</option>
        <option value="savings">Savings Account</option>
      </select>
        </div>
      )}
      {selectedOption === "" ? (
        <p className="mess">
        <span className="blinking-text">Choose where you want your money to be sent before you can be sent to the next step.</span>
      </p>
      ) : (
        <Button variant="danger" type="submit" className="butt">
        Submit
      </Button>
      )}

      </Form>
      </div>

        </div>
    );

}

export default Advance;