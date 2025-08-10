import React, { useState } from "react";
import { Container, Form, Button, Spinner, Card } from "react-bootstrap";
import axios from "axios";

export default function TravelPlanner() {
  const [formData, setFormData] = useState({
    from_city: "",
    destination_city: "",
    date_from: "",
    date_to: "",
    interests: ""
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post("http://localhost:8000/plan-trip", formData);
      setResult(res.data.result);
    } catch (error) {
      console.error(error);
      alert("Error fetching trip plan");
    }
    setLoading(false);
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4 text-center">🧳 AI Travel Planner</h2>
      <Form onSubmit={handleSubmit} className="mb-5">
        <Form.Group className="mb-3">
          <Form.Label>From City</Form.Label>
          <Form.Control
            name="from_city"
            value={formData.from_city}
            onChange={handleChange}
            placeholder="Enter your starting city"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Destination City</Form.Label>
          <Form.Control
            name="destination_city"
            value={formData.destination_city}
            onChange={handleChange}
            placeholder="Enter your destination"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>From Date</Form.Label>
          <Form.Control
            type="date"
            name="date_from"
            value={formData.date_from}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>To Date</Form.Label>
          <Form.Control
            type="date"
            name="date_to"
            value={formData.date_to}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Interests</Form.Label>
          <Form.Control
            name="interests"
            value={formData.interests}
            onChange={handleChange}
            placeholder="e.g. sightseeing, food, adventure"
            required
          />
        </Form.Group>

        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? <Spinner size="sm" animation="border" /> : "Generate Plan"}
        </Button>
      </Form>

      {result && (
        <Card>
          <Card.Header>🌍 Travel Plan Result</Card.Header>
          <Card.Body>
            <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify(result, null, 2)}</pre>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}
