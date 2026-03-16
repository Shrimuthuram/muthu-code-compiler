import React from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { PlayFill } from 'react-bootstrap-icons';

const RunButton = ({ onRun, loading }) => {
  return (
    <Button 
      variant="success" 
      onClick={onRun}
      disabled={loading}
      className="px-4 py-2 shadow-sm"
      size="lg"
    >
      {loading ? (
        <>
          <Spinner
            as="span"
            animation="border"
            size="sm"
            role="status"
            aria-hidden="true"
            className="me-2"
          />
          Running...
        </>
      ) : (
        <>
          <PlayFill className="me-2" size={20} />
          Run Code
        </>
      )}
    </Button>
  );
};

export default RunButton;