import { useState } from 'react';

function TitleCard({ title, children }) {
  return (
    <div className="title-card">
      <h2>{title}</h2>
      <div className='card-body'>
        {children}
      </div>
    </div>
  );
}

export default TitleCard;