import React, { useState, useEffect } from "react";
import logo from "./images/sociologo2.jpeg";
import { Navbar, Container, Nav } from 'react-bootstrap';
import "./Home.css";
import Button from 'react-bootstrap/Button';
import ReactGA from 'react-ga';
import Form from 'react-bootstrap/Form';
import { useNavigate ,Link } from 'react-router-dom';

function ForgotPassword(){
const navigate = useNavigate();
const[data2 , setData] = useState({
    email :"",
    idNumber :""
});
const [resetPassword , setResetPassword] = useState(false);
const handleInputChange = (event)=>{
    const { name, value } = event.target;
    setData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
}

const [data3 , setData3] = useState({
    newPassword :"",
    confirmPassword :""
});

const handlePasswordChange = (event)=>{
    const { name, value } = event.target;
    setData3((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
}


                    
const handlePasswordSubmit = async(event) =>{
    event.preventDefault();
    
    
    if(data3.newPassword ==="" || data3.confirmPassword===""){
        alert("enter new password and confirm it");
    }
    else if(data3.newPassword !== data3.confirmPassword){
        alert("passwords are not the same");
    }
    else{
        const formData2 = {};
        formData2.email = data2.email;
        formData2.newPassword = data3.newPassword;
    
                  //submit to server
                  try {
                    const responseM = await fetch('/api/resetPassword', {
                        method: 'POST',
                                  
                        headers: {
                          "Content-Type": "application/json",
                        },
                        body: JSON.stringify(formData2),
                      });
                          const data5 = await responseM.json();
                            if(responseM.ok){
                              if(data5.message ==="user not found"){
                                alert(data5.message);
                              }
                              else{
                                alert(data5.message);
                                navigate("/");
                              }
                          }
                            else if(!responseM.ok){
                              alert("Password change failed ");
                         }
                             
                                
                  } catch (error) {
                                console.error('Error submitting data:', error);
                                alert(error);
                              }
    
    
    
    }
    
    }



const handleSubmit = async(event)=>{
event.preventDefault();


ReactGA.event({
  category: 'Button',
  action: 'Click',
  label: 'ForgotPassword Button Clicked',
});



if(data2.email ==="" || data2.idNumber===""){
    alert("enter your email and idNumber");
}

else{
    const formData = {};
    formData.email = data2.email;
    formData.idNumber = data2.idNumber;

          //submit to server
          try {
            const response = await fetch('/api/forgotPassword', {
                method: 'POST',
                          
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
              });
                  const data = await response.json();
                    if(response.ok){
                      if(data.responseMessage ==="user is valid"){
                        setResetPassword(true);
                        //send new password and email to "api/resetPassword"



                      }
                      else{
                        alert(data.responseMessage);
                      }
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

          </Nav>
        </Container>
      </Navbar>

      <h3>Forgot Password</h3>
      <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" name="email" className="input" value={data2.email} onChange={handleInputChange} placeholder="Enter your email" />
        <Form.Text className="text-muted">
         We will never share your email with anyone
        </Form.Text>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Id Number</Form.Label>
        <Form.Control type="text" name="idNumber" className="input" value={data2.idNumber} onChange={handleInputChange} placeholder="Enter your id Number" />
        <Form.Text className="text-muted">
         We will never share your id Number with anyone
        </Form.Text>
      </Form.Group>
      <Button variant="danger" type="submit" className="butt-2">
        Submit
      </Button>
      </Form>
      {resetPassword && (
        <div>
        <h3>Reset Password</h3>
        <Form onSubmit={handlePasswordSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>New Password</Form.Label>
        <Form.Control type="password" name="newPassword" className="input" value={data3.newPassword} onChange={handlePasswordChange} placeholder="Enter new Password" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Confirm Password</Form.Label>
        <Form.Control type="password" name="confirmPassword" className="input" value={data3.confirmPassword} onChange={handlePasswordChange} placeholder="Confirm new Password" />
      </Form.Group>

      <Button variant="danger" type="submit" className="butt-2">
        Reset Password
      </Button>

        </Form>
        </div>
      )}

     

        </div>
    );
}

export default ForgotPassword;