import React from 'react';
import { useNavigate } from 'react-router-dom';

interface StudentCardProps {
  id: number;
  fullName: string;
  group: string;
  year: number;
  gpa: number;
  image: string;
}

export function StudentCard({ id, fullName, group, year, gpa, image }: StudentCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/students/${id}`);
  };

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <div 
        className="card h-100 shadow-sm" 
        onClick={handleClick}
        style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
      >
        <img 
          src={image} 
          className="card-img-top" 
          alt={fullName}
          style={{ height: '250px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h5 className="card-title">{fullName}</h5>
          <div className="card-text">
            <p className="mb-1"><strong>Group:</strong> {group}</p>
            <p className="mb-1"><strong>Year:</strong> {year}</p>
            <p className="mb-0"><strong>GPA:</strong> {gpa.toFixed(1)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
