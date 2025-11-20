import React from 'react';

const Navbar = () => {
    return (
<div className="max-w-[1050px] mx-auto flex justify-between items-center">
  <div className="">

    <a className=" text-xl font-bold">CS — Ticket System</a>
  </div>
 <div className='flex items-center'>
     <div className=" ">
    <ul className="menu menu-horizontal px-1">
        <li><a href="#">Home</a></li>
        <li><a href="#">FAQ</a></li>
      <li><a href="#">Changelog</a></li>
      <li><a>Blog</a></li>
      <li><a href="#">Download</a></li>
      <li><a>Contact</a></li>
    </ul>
  </div>
   <button className='btn bg-gradient-to-r from-[#422AD5] to-[#6C63FF] text-white'>+ New Ticket</button>
 </div>
</div>
    );
};

export default Navbar;