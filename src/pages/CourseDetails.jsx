import { useParams, useNavigate } from "react-router-dom"
import { Card, Button } from "react-bootstrap"

const courses = [
  { id: 1, title: "React Basics", level: "beginner", category: "frontend" },
  { id: 2, title: "Advanced React", level: "advanced", category: "frontend" },
  { id: 3, title: "Node.js Intro", level: "beginner", category: "backend" }
]

const CourseDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const course = courses.find(c => c.id === Number(id))

  if (!course) return <p>Course not found</p>

  return (
    <Card body>
      <h2>{course.title}</h2>
      <p>level: {course.level}</p>
      <p>category: {course.category}</p>

      <Button onClick={() => navigate(-1)} className="me-2">
        back
      </Button>

      <Button onClick={() => navigate("/courses")} variant="secondary">
        to list
      </Button>
    </Card>
  )
}

export default CourseDetails
