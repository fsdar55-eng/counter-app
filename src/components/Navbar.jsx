

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';

function BasicExample() {
  return (
    <Navbar expand="lg"  bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home"> <img className='w-25' src="https://images-beta.tossdown.com/site/65b73fb7-2706-4440-87b9-9555fcd0ba80.webp" alt="" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto ">
            <Nav.Link className='fs-5 text-light'>Home</Nav.Link>
            <Nav.Link className='fs-5 text-light'>About Us</Nav.Link>
            <Nav.Link className='fs-5 text-light'>Publication</Nav.Link>
              
          </Nav>
        </Navbar.Collapse>
         <Button variant="outline-light" className='rounded-5 py-3 mx-3'>Get a Frenchises</Button>
          <Button variant="danger"  className='rounded-5 py-3 px-3'>Order now</Button>
      </Container>
    </Navbar>
  );
}

export default BasicExample;

