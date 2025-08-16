import React, { useState } from 'react';

const Filters = ({ onFilterChange }) => {
  const [encryptedOnly, setEncryptedOnly] = useState(false);
  const [activeAntivirusOnly, setActiveAntivirusOnly] = useState(false);

  const handleEncryptedChange = () => {
    const value = !encryptedOnly;
    setEncryptedOnly(value);
    onFilterChange({ encryptedOnly: value, activeAntivirusOnly });
  };

  const handleAntivirusChange = () => {
    const value = !activeAntivirusOnly;
    setActiveAntivirusOnly(value);
    onFilterChange({ encryptedOnly, activeAntivirusOnly: value });
  };

  return (
    <div className="mb-6 flex space-x-8">
      <label className="inline-flex items-center space-x-2 cursor-pointer">
        <input
          type="checkbox"
          checked={encryptedOnly}
          onChange={handleEncryptedChange}
          className="form-checkbox h-5 w-5 text-indigo-600"
        />
        <span className="text-gray-700 font-medium">Show only encrypted disks</span>
      </label>
      <label className="inline-flex items-center space-x-2 cursor-pointer">
        <input
          type="checkbox"
          checked={activeAntivirusOnly}
          onChange={handleAntivirusChange}
          className="form-checkbox h-5 w-5 text-indigo-600"
        />
        <span className="text-gray-700 font-medium">Show only active antivirus</span>
      </label>
    </div>
  );
};

export default Filters;
