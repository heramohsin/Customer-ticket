import React from 'react';
import bgImg from '../../assets/vector1.png'

const Updown = ({ inProgressCount, resolvedCount }) => {
    return (
<div className='flex mt-7 max-w-[1050px] mx-auto justify-between items-center'>
    
    {/* In Progress */}
    <div className="relative h-55 w-[49%] bg-blue-500 rounded-2xl" 
        style={{ backgroundImage: `url(${bgImg})`}}>
        
        <div className="absolute inset-0 bg-gradient-to-r from-[#422AD5] to-[#8680f5] opacity-50 rounded-2xl"></div>
        
        <div className="relative z-10 flex items-center justify-center h-full text-white text-2xl">
            <div className='flex flex-col text-center'>
                <h2 className='text-3xl'>In-Progress</h2>
                <h1 className='text-5xl font-bold'>{inProgressCount}</h1>
            </div>
        </div>
    </div>

    {/* Resolved */}
    <div className="relative h-55 w-[49%] bg-blue-500 rounded-2xl" 
        style={{ backgroundImage: `url(${bgImg})`}}>
        
        <div className="absolute inset-0 bg-gradient-to-l from-[#0B5E06] to-[#4CAF50] opacity-50 rounded-2xl"></div>

        <div className="relative z-10 flex items-center justify-center h-full text-white text-2xl">
            <div className='flex flex-col text-center'>
                <h2 className='text-3xl'>Resolved</h2>
                <h1 className='text-5xl font-bold'>{resolvedCount}</h1>
            </div>
        </div>

    </div>
</div>
    );
};
export default Updown;







