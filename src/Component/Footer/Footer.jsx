import React from 'react';
import facebook from '../../assets/Group (2).png'
import twitter from '../../assets/Group (3).png'
import linkedin from '../../assets/Group (4).png'
import email from '../../assets/emai(2).png'


const Footer = () => {
    return (
        <div className='flex justify-around max-w-[1050px] mx-auto mt-10 bg-black'>
            <div className='w-4/12 '>
                <h1 className='text-xl font-semibold text-white'>CS — Ticket System</h1>
                <p className='text-white mt-4'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </div>
            <div>
                 <h1 className='text-xl font-semibold text-white'>Company</h1>
                 <ul className='grid gap-2 mt-4'>
                    <li className='text-white'>About Us</li>
                    <li className='text-white'>Our Mission</li>
                    <li className='text-white'>Contact Saled</li>
                 </ul>
            </div>
            <div className=''>
                <h1 className=' text-xl font-semibold text-white'>Services</h1>
                <ul className='grid gap-2 mt-4'>
                    <li className='text-white'>Products & Services</li>
                    <li className='text-white'>Customer Stories</li>
                    <li className='text-white'>Download Apps</li>
                </ul>
            </div>
            <div> 
                <h1 className='text-xl font-semibold text-white'>Information</h1>
                <ul className='grid gap-2 mt-4'>
                    <li className='text-white'>Products & Services</li>
                    <li className='text-white'>Customer Stories</li>
                    <li className='text-white'>Download Apps</li>
                </ul>
            </div>
            <div> 
                <h1 className='text-xl font-semibold text-white'>Social Links</h1>
                <ul className='grid gap-2 mt-4'>
                    <li className='flex gap-0.5'> <img src={facebook} alt="" /> <a className='text-white' href="#">@CS — Ticket System</a></li>
                    <li className='flex gap-0.5'> <img src={twitter} alt="" /> <a className='text-white' href="#">@CS — Ticket System</a></li>
                    <li className='flex gap-0.5'> <img src={linkedin} alt="" /> <a className='text-white' href="#">@CS — Ticket System</a></li>
                    <li className='flex gap-0.5'> <img src={email} alt="" /><a className='text-white' href="#">support@cst.com</a></li>
                </ul>
            </div>
        </div>
    );
};

export default Footer;