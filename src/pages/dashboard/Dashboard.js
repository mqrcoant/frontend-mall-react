import React, { useMemo, useState } from 'react';
import { Container, Row, Col, Card, Table, Form } from 'react-bootstrap';

const sampleLocals = [
  { id: 1, name: 'Cafetería Central', city: 'Madrid', status: 'Abierto' },
  { id: 2, name: 'Librería Norte', city: 'Barcelona', status: 'Cerrado' },
  { id: 3, name: 'Tienda Sol', city: 'Valencia', status: 'Abierto' },
];

const Dashboard = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sampleLocals;
    return sampleLocals.filter(
      (l) => l.name.toLowerCase().includes(q) || l.city.toLowerCase().includes(q) || String(l.id) === q
    );
  }, [query]);

  return (
    <Container className="mt-4">
      <h1>Dashboard</h1>
      <p>Visión general de los locales</p>

      <Row className="mb-3">
        <Col md={4} sm={12} className="mb-2">
          <Card>
            <Card.Body>
              <Card.Title>Locales totales</Card.Title>
              <Card.Text>{sampleLocals.length}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} sm={12} className="mb-2">
          <Card>
            <Card.Body>
              <Card.Title>Locales abiertos</Card.Title>
              <Card.Text>{sampleLocals.filter((l) => l.status === 'Abierto').length}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} sm={12} className="mb-2">
          <Card>
            <Card.Body>
              <Card.Title>Locales cerrados</Card.Title>
              <Card.Text>{sampleLocals.filter((l) => l.status === 'Cerrado').length}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col sm={12} md={6} lg={4}>
          <Form.Control
            placeholder="Buscar por nombre, ciudad o id"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>Lista de locales</Card.Title>
              <Table responsive striped bordered hover className="mt-3">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Ciudad</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((l) => (
                    <tr key={l.id}>
                      <td>{l.id}</td>
                      <td>{l.name}</td>
                      <td>{l.city}</td>
                      <td>{l.status}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              {filtered.length === 0 && <p>No hay resultados.</p>}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
