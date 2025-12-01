import { Card, Button } from "react-bootstrap"
import { Link } from "react-router-dom"

const Home = () => (
  <Card body>
    <h2>Hello</h2>
    <p>Choose a section:</p>

    <Button as={Link} to="/courses" className="me-2">
      courses list
    </Button>

    <Button as={Link} to="/profile" variant="secondary">
      profile
    </Button>
  </Card>
)

export default Home
