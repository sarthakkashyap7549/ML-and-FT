import { useState } from 'react';
import { extractResumeText } from '../utils/parser';

const ALLOWED_TYPES = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export default function ResumeUpload({ onResumeExtracted }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const validateFile = (selectedFile) => {
    setError('');

    // Check file type
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      const fileName = selectedFile.name.toLowerCase();
      const hasValidExtension = ALLOWED_EXTENSIONS.some(ext => fileName.endsWith(ext));
      
      if (!hasValidExtension) {
        setError('Invalid file type. Please upload a PDF or DOCX file.');
        return false;
      }
    }

    // Check file size
    if (selectedFile.size > MAX_SIZE) {
      setError('File is too large. Maximum size is 5MB.');
      return false;
    }

    return true;
  };

  const handleFileSelect = async (selectedFile) => {
    if (validateFile(selectedFile)) {
      setFile(selectedFile);
      
      // Extract and process text
      try {
        setIsProcessing(true);
        const extractedText = await extractResumeText(selectedFile);
        console.log('Extracted Resume Text:');
        console.log(extractedText);
        
        // Call the callback to update parent state
        if (onResumeExtracted) {
          onResumeExtracted(extractedText);
        }
      } catch (err) {
        console.error('Error extracting text:', err);
        setError(`Error processing file: ${err.message}`);
        setFile(null);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleInputChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const clearFile = () => {
    setFile(null);
    setError('');
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 transform ${
            isDragging
              ? 'border-blue-600 bg-blue-50 scale-105'
              : 'border-gray-300 bg-gray-50 hover:border-gray-400'
          } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{ pointerEvents: isProcessing ? 'none' : 'auto' }}
        >
          <div className="mb-6">
            <svg
              className={`mx-auto h-16 w-16 transition-colors duration-300 ${isDragging ? 'text-blue-500' : 'text-gray-400'}`}
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20a4 4 0 004 4h24a4 4 0 004-4V20m-6-4l-6-6m0 0l-6 6m6-6v14"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="text-gray-800 font-bold text-lg mb-2">
            {isDragging ? 'Drop your resume here' : 'Drag and drop your resume here'}
          </p>
          <p className="text-gray-500 text-base mb-6">or</p>

          <label className="inline-block">
            <input
              type="file"
              accept=".pdf,.docx,.doc"
              onChange={handleInputChange}
              disabled={isProcessing}
              className="hidden"
            />
            <span className={`${isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 cursor-pointer hover:shadow-md'} text-white px-6 py-2 rounded-lg transition-all duration-300 inline-block font-semibold`}>
              {isProcessing ? 'Processing...' : 'Browse Files'}
            </span>
          </label>

          <p className="text-gray-500 text-sm mt-6 font-medium">
            PDF or DOCX • Maximum 5MB
          </p>
        </div>
      ) : (
        <div className={`bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-8 transition-all duration-300 ${isProcessing ? 'opacity-60' : ''}`}>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              {isProcessing ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin">
                    <svg
                      className="h-8 w-8 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.581 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  </div>
                </div>
              ) : (
                <svg
                  className="h-8 w-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              )}
            </div>
            <div className="flex-grow">
              <h3 className="text-lg font-bold text-green-900 mb-3">
                {isProcessing ? 'Processing Your Resume' : 'Resume Uploaded Successfully'}
              </h3>
              <div className="space-y-2">
                <p className="text-base text-green-800 break-all font-semibold">
                  {file.name}
                </p>
                <p className="text-sm text-green-700">
                  {formatFileSize(file.size)}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={clearFile}
            disabled={isProcessing}
            className={`mt-6 w-full px-4 py-3 rounded-lg transition-all duration-300 text-base font-semibold ${
              isProcessing
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md'
            }`}
          >
            {isProcessing ? 'Processing...' : 'Re-upload Resume'}
          </button>
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-xl p-5 animate-slideIn">
          <p className="text-red-800 text-base flex items-start gap-3 font-medium">
            <svg
              className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
