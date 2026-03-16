import React from 'react';
import { Alert, Spinner, Card } from 'react-bootstrap';
import { Terminal, XCircle, CheckCircle } from 'react-bootstrap-icons';

const Output = ({ output, error, loading }) => {
  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2 text-muted">Executing your code...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="mt-3">
        <div className="d-flex align-items-center mb-2">
          <XCircle className="me-2" size={20} />
          <strong>Error:</strong>
        </div>
        <pre className="mb-0" style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>
          {error}
        </pre>
      </Alert>
    );
  }

  if (output) {
    return (
      <Card className="mt-3">
        <Card.Header className="bg-success text-white d-flex align-items-center">
          <CheckCircle className="me-2" size={18} />
          <strong>Output</strong>
        </Card.Header>
        <Card.Body>
          <pre style={{ 
            whiteSpace: 'pre-wrap', 
            wordWrap: 'break-word',
            fontFamily: 'monospace',
            margin: 0,
            fontSize: '14px'
          }}>
            {output}
          </pre>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div className="text-center p-4 text-muted">
      <Terminal size={40} className="mb-2" />
      <p>Click "Run Code" to see the output here</p>
    </div>
  );
};

export default Output;