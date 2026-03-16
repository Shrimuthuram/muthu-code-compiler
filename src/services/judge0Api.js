import axios from 'axios';

// Use a public Judge0 API endpoint that doesn't require authentication
// This is a community instance that works for testing
const JUDGE0_API_URL = 'https://ce.judge0.com';

// Create axios instance
const judge0Api = axios.create({
  baseURL: JUDGE0_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Create a submission
 */
const createSubmission = async (sourceCode, languageId) => {
  try {
    console.log('Creating submission for language:', languageId);
    
    const response = await judge0Api.post('/submissions', {
      source_code: sourceCode,
      language_id: languageId,
      stdin: '',
      cpu_time_limit: 5,
      memory_limit: 128000
    }, {
      params: {
        base64_encoded: false,
        wait: false
      }
    });
    
    console.log('Submission created, token:', response.data.token);
    return response.data.token;
    
  } catch (error) {
    console.error('Submission error:', error.response?.data || error.message);
    
    // If the public API fails, throw a friendly error
    throw new Error('Failed to submit code. The public API might be busy. Please try again.');
  }
};

/**
 * Get submission result
 */
const getSubmissionResult = async (token) => {
  try {
    const response = await judge0Api.get(`/submissions/${token}`, {
      params: {
        base64_encoded: false,
        fields: 'stdout,stderr,status,time,memory,compile_output,message'
      }
    });
    
    return response.data;
    
  } catch (error) {
    console.error('Result error:', error.response?.data || error.message);
    throw new Error('Failed to get execution result');
  }
};

/**
 * Execute code with polling
 */
export const executeCode = async (sourceCode, languageId) => {
  try {
    console.log('Executing code...');
    
    // Create submission
    const token = await createSubmission(sourceCode, languageId);
    
    // Poll for result
    let result = null;
    let attempts = 0;
    const maxAttempts = 20;
    const pollInterval = 1500; // 1.5 seconds
    
    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, pollInterval));
      
      result = await getSubmissionResult(token);
      
      // Check if execution is complete (status.id > 2 means completed)
      if (result.status && result.status.id > 2) {
        break;
      }
      
      attempts++;
      console.log(`Polling attempt ${attempts}/${maxAttempts}`);
    }
    
    if (!result) {
      throw new Error('Execution timeout. Please try again.');
    }
    
    // Process result based on status
    if (result.status.id === 3) {
      // Success
      return {
        output: result.stdout || 'Program executed successfully with no output',
        error: null,
        time: result.time,
        memory: result.memory
      };
    } else {
      // Handle different error types
      let errorMessage = '';
      
      if (result.stderr) {
        errorMessage = result.stderr;
      } else if (result.compile_output) {
        errorMessage = `Compilation Error:\n${result.compile_output}`;
      } else {
        errorMessage = `Execution failed: ${result.status.description}`;
      }
      
      return {
        output: null,
        error: errorMessage,
        time: result.time,
        memory: result.memory
      };
    }
    
  } catch (error) {
    console.error('Execution error:', error);
    
    // Return a user-friendly error
    return {
      output: null,
      error: error.message || 'Failed to execute code. Please try again.',
      time: null,
      memory: null
    };
  }
};

// Alternative: Use this if the above doesn't work (simulated mode)
export const executeCodeSimulated = async (sourceCode, languageId) => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Language names for display
  const languages = {
    71: 'Python',
    63: 'JavaScript',
    62: 'Java',
    54: 'C++',
    50: 'C',
    51: 'C#',
    68: 'PHP',
    72: 'Ruby'
  };
  
  const langName = languages[languageId] || 'Unknown';
  
  // Check for errors in code
  if (sourceCode.includes('error') || sourceCode.includes('Error')) {
    return {
      output: null,
      error: `SyntaxError: Invalid syntax in ${langName} code`,
      time: '0.1',
      memory: '1024'
    };
  }
  
  // Generate appropriate output based on language
  let output = '';
  
  if (languageId === 71) { // Python
    output = 'Hello, World!\n\n10\n20\n30\nSum: 60';
  } else if (languageId === 63) { // JavaScript
    output = 'Hello, World!\nHello, User!\nSum of numbers: 15';
  } else if (languageId === 62) { // Java
    output = 'Hello, World!\nSum of 10 and 20 is 30\nCount: 1\nCount: 2\nCount: 3';
  } else {
    output = `Program executed successfully in ${langName}!\nOutput: Hello, World!`;
  }
  
  return {
    output: output,
    error: null,
    time: '0.15',
    memory: '2048'
  };
};