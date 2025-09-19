import React, { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';
import StudentForm from './StudentForm';
import './StudentList.css';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    limit: 10,
    offset: 0,
    totalCount: 0,
    hasMore: false
  });
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // Fetch students from API
  const fetchStudents = async (offset = 0, limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      const response = await studentAPI.getStudents(offset, limit);
      setStudents(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError('Failed to fetch students: ' + err.message);
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle pagination
  const handlePreviousPage = () => {
    if (pagination.offset > 0) {
      const newOffset = Math.max(0, pagination.offset - pagination.limit);
      fetchStudents(newOffset, pagination.limit);
    }
  };

  const handleNextPage = () => {
    if (pagination.hasMore) {
      const newOffset = pagination.offset + pagination.limit;
      fetchStudents(newOffset, pagination.limit);
    }
  };

  // Handle student deletion
  const handleDeleteStudent = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await studentAPI.deleteStudent(id);
        // Refresh the current page
        fetchStudents(pagination.offset, pagination.limit);
      } catch (err) {
        setError('Failed to delete student: ' + err.message);
        console.error('Error deleting student:', err);
      }
    }
  };

  // Handle form submission (create/update)
  const handleFormSubmit = async (studentData) => {
    try {
      if (editingStudent) {
        // Update existing student
        await studentAPI.updateStudent(editingStudent.id, studentData);
      } else {
        // Create new student
        await studentAPI.createStudent(studentData);
      }
      
      // Reset form state
      setShowForm(false);
      setEditingStudent(null);
      
      // Refresh the current page
      fetchStudents(pagination.offset, pagination.limit);
    } catch (err) {
      setError('Failed to save student: ' + err.message);
      console.error('Error saving student:', err);
    }
  };

  // Handle edit button click
  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  // Handle add new student button click
  const handleAddStudent = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  // Close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
    <div className="student-list-container">
      <div className="header">
        <h1>Student Management System</h1>
        <button className="btn btn-primary" onClick={handleAddStudent}>
          Add New Student
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {showForm && (
        <StudentForm
          student={editingStudent}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseForm}
        />
      )}

      <div className="students-table-container">
        {loading ? (
          <div className="loading">Loading students...</div>
        ) : (
          <>
            <table className="students-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>CGPA</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="no-data">
                      No students found
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.cgpa}</td>
                      <td>{new Date(student.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => handleEditStudent(student)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDeleteStudent(student.id, student.name)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="pagination">
              <button
                className="btn btn-sm"
                onClick={handlePreviousPage}
                disabled={pagination.offset === 0}
              >
                Previous
              </button>
              <span className="pagination-info">
                Showing {pagination.offset + 1} to {Math.min(pagination.offset + pagination.limit, pagination.totalCount)} of {pagination.totalCount} students
              </span>
              <button
                className="btn btn-sm"
                onClick={handleNextPage}
                disabled={!pagination.hasMore}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default StudentList;
