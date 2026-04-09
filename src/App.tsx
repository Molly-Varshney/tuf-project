import React from 'react';
import CalendarContainer from './components/CalendarContainer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f5f5] flex flex-col p-4 md:p-8 lg:p-12 overflow-x-hidden md:overflow-hidden justify-start md:justify-center items-stretch md:items-center">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:h-full">
        <CalendarContainer />
      </div>
    </div>
  );
};

export default App;
