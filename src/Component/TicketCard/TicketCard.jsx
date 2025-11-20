
import React from 'react';

const TicketCard = ({ Informations, handleAddProgress }) => {

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

      {Informations.map(data => (
        <div key={data.id} className="p-4 border rounded-lg bg-white shadow">
          <h2 className="text-xl font-semibold">{data.title}</h2>
          <p>{data.description}</p>
          <p><b>Customer:</b> {data.customer}</p>
          <p><b>Priority:</b> {data.priority}</p>

          <button 
            onClick={() => handleAddProgress(data)}
            className='btn btn-primary mt-3'
          >
            Add to Progress
          </button>
        </div>
      ))}
    </div>
  );
};

export default TicketCard;
