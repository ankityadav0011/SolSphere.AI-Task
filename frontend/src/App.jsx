import React, { useState } from 'react';
import MachineList from './components/MachineList';
import Filters from './components/Filters';

function App() {
  const [filters, setFilters] = useState({});

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Solsphere Admin Dashboard
      </h1>
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">
        <Filters onFilterChange={setFilters} />
        <MachineList filters={filters} />
      </div>
    </div>
  );
}

export default App;
