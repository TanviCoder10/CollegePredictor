import React from 'react';

const CollegeCard = ({ data, category }) => {
  return (
    <div className="card">
      <h3>{data.college}</h3>
      <p><strong>Branch:</strong> {data.branch}</p>
      <p><strong>City:</strong> {data.city}</p>
      <p><strong>Cutoff ({category}):</strong> {data[category]}</p>
    </div>
  );
};

export default CollegeCard;