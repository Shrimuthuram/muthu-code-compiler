import React from 'react';
import MonacoEditor from '@monaco-editor/react';
import { Spinner } from 'react-bootstrap';

const Editor = ({ code, onChange, language }) => {
  // Handle editor mounting
  const handleEditorDidMount = (editor, monaco) => {
    // You can customize editor settings here
    editor.updateOptions({
      fontSize: 14,
      fontFamily: 'Consolas, "Courier New", monospace',
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      automaticLayout: true,
      tabSize: 4,
      wordWrap: 'on'
    });
  };

  // Loading component for Monaco Editor
  const LoadingComponent = () => (
    <div className="text-center p-4">
      <Spinner animation="border" variant="primary" />
      <p className="mt-2">Loading editor...</p>
    </div>
  );

  return (
    <div style={{ height: '500px', border: '1px solid #ddd', borderRadius: '4px' }}>
      <MonacoEditor
        height="100%"
        language={language}
        value={code}
        onChange={onChange}
        theme="vs-dark"
        options={{
          readOnly: false,
          cursorStyle: 'line',
          lineNumbers: 'on',
          renderWhitespace: 'selection',
          quickSuggestions: true,
          folding: true,
          renderLineHighlight: 'all'
        }}
        loading={<LoadingComponent />}
        onMount={handleEditorDidMount}
      />
    </div>
  );
};

export default Editor;