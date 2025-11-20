import React from 'react';

const Sidebar = ({ inProgress, handleComplete }) => {
    return (
        <div className='p-4 bg-gray-100 rounded-lg shadow h-fit'>
            <h2 className='text-2xl font-bold mb-4'>Task Status</h2>

            {inProgress.length === 0 && <p>No tasks yet...</p>}

            {inProgress.map(task => (
                <div key={task.id} className='p-3 bg-white rounded shadow mb-3'>
                    <h3 className='font-semibold'>{task.title}</h3>

                    <button 
                        onClick={() => handleComplete(task)}
                        className='btn btn-success mt-2'
                    >
                        Complete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Sidebar;
