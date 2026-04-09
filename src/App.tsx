import React from 'react';
import CalendarContainer from './components/CalendarContainer';

const App: React.FC = () => {
  return (
    <div className="h-screen w-screen bg-[#f5f5f5] flex flex-col p-4 md:p-8 lg:p-12 overflow-hidden justify-center items-center">
      <div className="w-full h-full max-w-7xl mx-auto flex flex-col">
        <CalendarContainer />
      </div>
    </div>
  );
};

export default App;
