import { useSearchParams, Link } from "react-router-dom"
import { Card, Row, Col, Form } from "react-bootstrap"

const courses = [
  { id: 1, title: "React Basics", level: "beginner", category: "frontend" },
  { id: 2, title: "Advanced React", level: "advanced", category: "frontend" },
  { id: 3, title: "Node.js Intro", level: "beginner", category: "backend" }
]

const Courses = () => {
  const [params, setParams] = useSearchParams()

  const search = params.get("search") || ""
  const level = params.get("level") || "all"

  const updateParams = (key, value) => {
    const newParams = new URLSearchParams(params)
    newParams.set(key, value)
    setParams(newParams)
  }

  const filtered = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase())
    const matchesLevel = level === "all" || c.level === level
    return matchesSearch && matchesLevel
  })

  return (
    <>
      <h2>Courses</h2>

      <Row className="mb-3">
        <Col sm={6}>
          <Form.Control
            placeholder="Search..."
            value={search}
            onChange={e => updateParams("search", e.target.value)}
          />
        </Col>
        <Col sm={6}>
          <Form.Select
            value={level}
            onChange={e => updateParams("level", e.target.value)}
          >
            <option value="all">All levels</option>
            <option value="beginner">Beginner</option>
            <option value="advanced">Advanced</option>
          </Form.Select>
        </Col>
      </Row>

      <Row>
        {filtered.map(course => (
          <Col sm={4} key={course.id} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{course.title}</Card.Title>
                <Card.Text>Level: {course.level}</Card.Text>
                <Link to={`/courses/${course.id}`} className="btn btn-primary">
                  View details
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  )
}

export default Courses
