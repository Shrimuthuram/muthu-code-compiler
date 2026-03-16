import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import { languages } from '../config/languages';

const LanguageSelector = ({ selectedLanguage, onLanguageChange }) => {
  const handleChange = (e) => {
    const selectedId = parseInt(e.target.value);
    const language = languages.find(lang => lang.id === selectedId);
    onLanguageChange(language);
  };

  return (
    <Form.Group>
      <Form.Label className="fw-bold">Programming Language</Form.Label>
      <Form.Select 
        value={selectedLanguage.id} 
        onChange={handleChange}
        className="shadow-sm"
      >
        {languages.map((lang) => (
          <option key={lang.id} value={lang.id}>
            {lang.name}
          </option>
        ))}
      </Form.Select>
      <Form.Text className="text-muted">
        Select the programming language for your code
      </Form.Text>
    </Form.Group>
  );
};

export default LanguageSelector;