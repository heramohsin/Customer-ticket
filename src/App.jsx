
import { Suspense, use, useState } from 'react';
import './App.css'
import Navbar from './Component/Navbar/Navbar'
import Updown from './Component/Updown/Updown'
import TicketCard from './Component/TicketCard/TicketCard';
import Sidebar from './Component/Sidebar/Sidebar';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './Component/Footer/Footer';

const fetchData = async () => {
  const res = await fetch('/TicketInformation.json');
  return res.json();
}

const information = fetchData();

function App() {

  const Informations = use(information);

  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  // Add to Progress
  const handleAddProgress = (ticket) => {

    // Already added check
    if (inProgress.find(item => item.id === ticket.id)) {
      toast.warning("Already added to progress!");
      return;
    }

    setInProgress([...inProgress, ticket]);
    toast.success("Added to In-Progress!");
  };

  // Complete Task
  const handleComplete = (ticket) => {
    setInProgress(inProgress.filter(item => item.id !== ticket.id));
    setResolved([...resolved, ticket]);

    toast.success("Task marked as Completed!");
  };

  return (
    <>
      <ToastContainer position='top-right' />

      <Navbar />

      <Updown 
        inProgressCount={inProgress.length}
        resolvedCount={resolved.length}
      />

      <div className=" justify-between mt-10  max-w-[1050px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* LEFT */}
        <div className="md:col-span-2">
          <Suspense fallback={<div className='flex justify-center'>
            <span className="loading loading-spinner loading-xl"></span>
          </div>}>
            <TicketCard 
              Informations={Informations}
              handleAddProgress={handleAddProgress}
            />
          </Suspense>
        </div>

        {/* RIGHT */}
        <Sidebar 
          inProgress={inProgress}
          handleComplete={handleComplete}
        />
      </div>
      <Footer />
    </>
  )
}

export default App;

