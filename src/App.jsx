import React, { useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import Header from './components/Header';
import Editor from './components/Editor';
import LanguageSelector from './components/LanguageSelector';
import RunButton from './components/RunButton';
import Output from './components/Output';
import { executeCode } from './services/judge0Api';
import './App.css';

function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState({
    id: 71,
    name: 'Python 3',
    template: '# Write your Python code here\nprint("Hello, World!")'
  });
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [executionTime, setExecutionTime] = useState(null);
  const [apiStatus, setApiStatus] = useState('online'); // 'online' or 'offline'

  const handleLanguageChange = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    setCode(selectedLanguage.template);
    setOutput('');
    setError('');
  };

  const handleRunCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to execute');
      return;
    }

    setLoading(true);
    setOutput('');
    setError('');
    setExecutionTime(null);

    try {
      const startTime = performance.now();
      
      // Try the real API first
      try {
        const result = await executeCode(code, language.id);
        const endTime = performance.now();
        
        setExecutionTime(((endTime - startTime) / 1000).toFixed(2));
        
        if (result.error) {
          setError(result.error);
        } else {
          setOutput(result.output);
        }
        setApiStatus('online');
      } catch (apiError) {
        // If real API fails, use simulated mode
        console.log('API failed, using simulation:', apiError);
        setApiStatus('offline');
        
        // Simulate execution
        setTimeout(() => {
          const mockOutputs = {
            71: 'Hello, World!\n\n10 + 20 = 30\n\n[Demo Mode - API Unavailable]',
            63: 'Hello, World!\nHello, User!\nSum: 15\n\n[Demo Mode - API Unavailable]',
            62: 'Hello, World!\nSum: 30\nCount: 1\nCount: 2\nCount: 3\n\n[Demo Mode - API Unavailable]',
            54: 'Hello, World!\nSum: 30\nCount: 1\nCount: 2\nCount: 3\n\n[Demo Mode - API Unavailable]'
          };
          
          setOutput(mockOutputs[language.id] || `Program executed in ${language.name}\n\n[Demo Mode - API Unavailable]`);
          setLoading(false);
        }, 1500);
        
        return;
      }
      
    } catch (err) {
      setError(err.message || 'Failed to execute code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Header />
      <Container fluid className="main-content">
        {apiStatus === 'offline' && (
          <Alert variant="warning" className="mb-3">
            ⚡ Running in demo mode. API connection unavailable.
          </Alert>
        )}
        
        <Row className="mb-4">
          <Col>
            <h1 className="text-center mb-4">Muthu Compiler</h1>
            <p className="text-center text-muted">
              Write, run, and test your code in multiple programming languages
            </p>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={8}>
            <LanguageSelector 
              selectedLanguage={language}
              onLanguageChange={handleLanguageChange}
            />
          </Col>
          <Col md={4} className="d-flex justify-content-end">
            <RunButton 
              onRun={handleRunCode}
              loading={loading}
            />
          </Col>
        </Row>

        <Row>
          <Col lg={8} className="mb-4">
            <div className="editor-section">
              <Editor 
                code={code}
                onChange={setCode}
                language={language.name.toLowerCase()}
              />
            </div>
          </Col>
          
          <Col lg={4}>
            <div className="output-section">
              <h5 className="mb-3">Output</h5>
              {executionTime && (
                <Alert variant="info" className="py-2">
                  Execution Time: {executionTime} seconds
                </Alert>
              )}
              <Output 
                output={output}
                error={error}
                loading={loading}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;