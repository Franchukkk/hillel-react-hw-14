import { Button, Card } from "react-bootstrap"
import { useNavigate } from "react-router-dom"

const Profile = () => {
  const navigate = useNavigate()

  return (
    <Card body>
      <h2>Profile</h2>

      <Button onClick={() => navigate("/courses")}>
        to courses
      </Button>
    </Card>
  )
}

export default Profile
