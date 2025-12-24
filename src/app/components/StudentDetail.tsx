import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { students } from '../../data/students';

export function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const student = students.find(s => s.id === Number(id));

  if (!student) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          Student not found
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to List
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <button 
        className="btn btn-outline-primary mb-4"
        onClick={() => navigate('/')}
      >
        ← Back to List
      </button>

      <div className="row">
        <div className="col-md-4 mb-4">
          <img 
            src={student.image} 
            alt={student.fullName}
            className="img-fluid rounded shadow-lg"
            style={{ width: '100%', maxWidth: '400px' }}
          />
        </div>
        
        <div className="col-md-8">
          <div className="card shadow-lg">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">Student Details</h2>
            </div>
            <div className="card-body">
              <div className="mb-4">
                <h3 className="border-bottom pb-2">{student.fullName}</h3>
              </div>
              
              <div className="row">
                <div className="col-sm-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted mb-2">Student ID</h6>
                    <p className="h5 mb-0">{student.id}</p>
                  </div>
                </div>
                
                <div className="col-sm-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted mb-2">Group</h6>
                    <p className="h5 mb-0">{student.group}</p>
                  </div>
                </div>
                
                <div className="col-sm-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted mb-2">Year of Study</h6>
                    <p className="h5 mb-0">Year {student.year}</p>
                  </div>
                </div>
                
                <div className="col-sm-6 mb-3">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted mb-2">GPA</h6>
                    <p className="h5 mb-0">{student.gpa.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
