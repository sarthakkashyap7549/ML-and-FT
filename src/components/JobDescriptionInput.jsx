import { useState } from 'react';

export default function JobDescriptionInput({ onJobDescriptionChange, disabled }) {
  const [jobDescription, setJobDescription] = useState('');

  const handleChange = (e) => {
    const text = e.target.value;
    setJobDescription(text);
    onJobDescriptionChange(text);
  };

  const clearInput = () => {
    setJobDescription('');
    onJobDescriptionChange('');
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-4">
        <label htmlFor="jobDescription" className="block text-sm font-semibold text-gray-900 mb-2">
          Paste the Job Description
        </label>
        <p className="text-sm text-gray-600">
          Copy and paste the entire job description to find exact skill matches.
        </p>
      </div>

      <div className="relative">
        <textarea
          id="jobDescription"
          value={jobDescription}
          onChange={handleChange}
          disabled={disabled}
          placeholder="Paste job description here..."
          className={`w-full h-48 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors ${disabled ? 'bg-gray-50 cursor-not-allowed text-gray-500' : 'bg-white'
            }`}
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-gray-500">
          {jobDescription.length} characters
        </p>
        {jobDescription.length > 0 && (
          <button
            onClick={clearInput}
            disabled={disabled}
            className={`text-xs px-3 py-1 rounded font-medium transition-colors ${disabled
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-red-600 hover:bg-red-50'
              }`}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
