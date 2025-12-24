import React, { useState } from 'react';
import { students } from '../../data/students';
import { StudentCard } from './StudentCard';

export function StudentList() {
  const [displayCount, setDisplayCount] = useState(10);

  const handleSeeMore = () => {
    setDisplayCount(20);
  };

  const visibleStudents = students.slice(0, displayCount);
  const canShowMore = displayCount < 20 && students.length > displayCount;

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Student Catalog</h1>
      
      <div className="row">
        {visibleStudents.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            fullName={student.fullName}
            group={student.group}
            year={student.year}
            gpa={student.gpa}
            image={student.image}
          />
        ))}
      </div>

      {canShowMore && (
        <div className="text-center mt-4">
          <button 
            className="btn btn-primary btn-lg"
            onClick={handleSeeMore}
          >
            See More
          </button>
        </div>
      )}

      {displayCount >= 20 && (
        <div className="text-center mt-4">
          <button 
            className="btn btn-secondary btn-lg"
            disabled
          >
            All Students Loaded
          </button>
        </div>
      )}
    </div>
  );
}
