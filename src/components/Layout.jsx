import { Container, Navbar, Nav } from "react-bootstrap"
import { Link } from "react-router-dom"
import { useLocation } from "react-router-dom"

const Layout = ({ children }) => {
  const location = useLocation()

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="sm" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">LMS</Navbar.Brand>

          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/courses">Courses</Nav.Link>
            <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
          </Nav>

          <span className="text-light">
            Current route: {location.pathname}
          </span>
        </Container>
      </Navbar>

      <Container>{children}</Container>
    </>
  )
}

export default Layout
