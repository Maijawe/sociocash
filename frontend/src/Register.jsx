import React , { useState }  from "react";
import logo from "./images/sociologo2.jpeg";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ReactGA from 'react-ga';
import "./App.css";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate ,Link } from 'react-router-dom';

function Register(){
  const navigate = useNavigate();
    const [data,setData] = useState({
        email :"",
        password :"",
        confirmPassword :"",
        surname :"",
        cellNumbers :"",
        idNumber :"",
        fullnames :"",     
    });

    const [contract, setContract] = useState(false);
  

    const handleContract = () => {
      setContract(!contract);
    };


    const [statement, setStatement] = useState(null);

    const handleStatementChange = (event) => {
      const selectedFile = event.target.files[0];
      setStatement(selectedFile);
    };



  

    
    const [idPicture, setIdPicture] = useState(null);

    const handleIdChange = (event) => {
      setIdPicture(event.target.files[0]);
    };


    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }));
      };

      const handleSubmit = async (event) =>{
        event.preventDefault();

        ReactGA.event({
          category: 'Button',
          action: 'Click',
          label: 'Registration Button Clicked',
        });


        if(data.email ==="" || data.fullnames === ""){
          alert("enter email and fullnames");
        }
        else if (data.cellNumbers ==="" || data.idNumber ===""){
          alert("enter cellnumbers and idNumber");
        }
        else if (data.surname ===""){
          alert("enter surname");
        }
        else if (data.password ==="" || data.confirmPassword ===""){
          alert("enter password and confirm password");
        }
        else if(!statement){
          alert("upload 3 months statement");
          return;
       
        }
        else if(!idPicture){
          alert("upload Id picture");
          return;
        }

        else{

          if(data.password !== data.confirmPassword){
            alert("Passwords do not match");
          }
          else{
            //run the code
            const formData = new FormData();
            formData.append('statement', statement);
            formData.append('idPicture', idPicture);
            formData.append('fullnames', data.fullnames);
            formData.append('surname', data.surname);
            formData.append('cellNumbers', data.cellNumbers);
            formData.append('idNumber', data.idNumber);
            formData.append('email', data.email);
            formData.append('password', data.password);




            //submit to server
            try {
              const response = await fetch('/api/registration', {
                method: 'POST',
                
                body: formData
              });
              const data = await response.json();
              if(response.ok){
                console.log('Data submitted successfully:', data);
                alert("you have been successfully registered on sociocash");
                navigate("/");
              }
              else if(!response.ok){
                alert("failed to register");
              }
           
              
            } catch (error) {
              console.error('Error submitting data:', error);
              alert(error);
            }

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

          </Nav>
        </Container>
      </Navbar>

        <h1>Registration</h1>
        <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Fullnames</Form.Label>
        <Form.Control type="text" name="fullnames" value={data.fullnames} onChange={handleInputChange} placeholder="Enter fullnames" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Surname</Form.Label>
        <Form.Control type="text" name="surname" value={data.surname} onChange={handleInputChange} placeholder="Enter surname" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>cellNumbers</Form.Label>
        <Form.Control type="tel" name="cellNumbers" value={data.cellNumbers} onChange={handleInputChange} placeholder="Enter cellnumbers" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>IdNumber</Form.Label>
        <Form.Control type="text" name="idNumber" value={data.idNumber} onChange={handleInputChange} placeholder="Enter id number" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>IdPicture</Form.Label>
        <Form.Control type="file" name="idPicture" id="idPicture" accept="image/*"  onChange={handleIdChange} placeholder="Submit Id photo" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>3 months statement</Form.Label>
        
        <Form.Control type="file"  id="statement" name="statement" accept=".pdf"  onChange={handleStatementChange} placeholder="Submit 3 months statement" />
        <Form.Text className="text-muted">
          Strictly submit a pdf bank statement.
        </Form.Text>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" name="email" value={data.email} onChange={handleInputChange} placeholder="Enter email" />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" name="password" value={data.password} onChange={handleInputChange} placeholder="Password" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>ConfirmPassword</Form.Label>
        <Form.Control type="password" name="confirmPassword" value={data.confirmPassword} onChange={handleInputChange} placeholder="Confirm Password" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicCheckbox">
      </Form.Group>
        <h3>Agreement to legal Terms</h3>
        <Form.Group className="mb-3" controlId="formBasicPassword"></Form.Group>
      <Form.Text className="text-muted">
          This is a legal contract that is binding SocioCash with our clients.

          Late payment Policy - if you miss a payment of your advance , SocioCash will
          charge you 1.13% daily on your advance until you settle the outstanding amount .

          SocioCash charges 35% interest rate per month

          If you fail to settle any advance , SocioCash has the right to take legal actions
          against you such as reporting your transactions to credit bureaus that will impact
          your credit scores .
        </Form.Text>
        <h3>Data Privacy</h3>
        <Form.Text className="text-muted">
          SocioCash agrees to not share information with third parties without your consent
        </Form.Text>
        <Form.Group/>

        <label>
        <input type="checkbox" checked={contract} onChange={handleContract} />
        I agree to the terms and conditions
      </label>


        <Button variant="danger"  type="submit" hidden={!contract}>
        Submit
      </Button>

        </Form>

        </div>
      );

}

export default Register;