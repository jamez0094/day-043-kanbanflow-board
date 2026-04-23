import React, { useState } from 'react';

function AddItemForm({ onSubmit, placeholder, buttonText, className = '' }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSubmit(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 ${className}`}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={placeholder}
        className="flex-grow p-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 transition duration-150 ease-in-out"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition duration-150 ease-in-out"
      >
        {buttonText}
      </button>
    </form>
  );
}

export default AddItemForm;
