import React , { useState }  from "react";
import logo from "./images/sociologo2.jpeg";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import ReactGA from 'react-ga';
import Navbar from 'react-bootstrap/Navbar';
import "./App.css";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate ,Link } from 'react-router-dom';



function Login(){
  const navigate = useNavigate();

    const [data,setData] = useState({
        email :"",
        password :""
    })
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }));
      };

    function handleSubmit(event){
        event.preventDefault();


        ReactGA.event({
          category: 'Button',
          action: 'Click',
          label: 'Login Button Clicked',
        });



        if(data.email === ""  || data.password ===""){
            alert("enter email and password");
        }
        else{
            console.log(data.email);
            const sendDataToServer = async () => {
                
            

                const response = await fetch('/api/login', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify(data)
                });
            
                // Handle the response from the server if needed
                const result = await response.json();
                console.log(result);
                if(!response.ok){
                    alert(result.message);
                }
                else if(response.ok){
                    alert("login successfully");
                    navigate("/homepage");
                }

        }
        sendDataToServer(); 
    }
    }


    return(
        <div className="app">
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

      <img className="socioLogo"
        src={logo}
        width="300"
        height="300"
      />

<Form onSubmit={handleSubmit}>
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
      <Button variant="danger" type="submit">
        Submit
      </Button>
      <nav>
  <ul>
    <li><Link to="/register">Register</Link></li>
    <li><Link to="/forgotpassword">Forgot Password</Link></li>
    <li className="link"><Link to="/creditreport">Get Credit Report</Link></li>
  </ul>
</nav>
    </Form>
        </div>
    );
}

export default Login;