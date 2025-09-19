const API_BASE_URL = 'http://localhost:3000';

// Basic authentication credentials
const authCredentials = {
  username: 'admin',
  password: 'admin@123'
};

// Helper function to create basic auth header
const createAuthHeader = () => {
  const credentials = btoa(`${authCredentials.username}:${authCredentials.password}`);
  return `Basic ${credentials}`;
};

// Helper function to make authenticated API requests
const makeAuthenticatedRequest = async (url, options = {}) => {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': createAuthHeader(),
      ...options.headers,
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }
  
  return response;
};

// API functions for student operations
export const studentAPI = {
  // Get all students with pagination
  getStudents: async (offset = 0, limit = 10) => {
    const url = `${API_BASE_URL}/students?offset=${offset}&limit=${limit}`;
    const response = await makeAuthenticatedRequest(url);
    return await response.json();
  },

  // Get a single student by ID
  getStudent: async (id) => {
    const url = `${API_BASE_URL}/students/${id}`;
    const response = await makeAuthenticatedRequest(url);
    return await response.json();
  },

  // Create a new student
  createStudent: async (studentData) => {
    const url = `${API_BASE_URL}/students`;
    const response = await makeAuthenticatedRequest(url, {
      method: 'POST',
      body: JSON.stringify(studentData),
    });
    return await response.json();
  },

  // Update a student
  updateStudent: async (id, studentData) => {
    const url = `${API_BASE_URL}/students/${id}`;
    const response = await makeAuthenticatedRequest(url, {
      method: 'PUT',
      body: JSON.stringify(studentData),
    });
    return await response.json();
  },

  // Delete a student
  deleteStudent: async (id) => {
    const url = `${API_BASE_URL}/students/${id}`;
    const response = await makeAuthenticatedRequest(url, {
      method: 'DELETE',
    });
    return response.ok;
  },
};
