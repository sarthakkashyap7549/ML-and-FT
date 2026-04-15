import { useState } from 'react';
import Layout from './components/Layout';
import ResumeUpload from './components/ResumeUpload';
import JobDescriptionInput from './components/JobDescriptionInput';
import Results from './components/Results';
import LoadingSpinner from './components/LoadingSpinner';
import { analyzeResumeAPI } from './utils/api';

function App() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleResumeExtracted = (text) => {
    setResumeText(text);
    // Reset analysis when new resume is uploaded
    setAnalysis(null);
  };

  const handleJobDescriptionChange = (text) => {
    setJobDescription(text);
  };

  const handleAnalyze = async () => {
    if (!resumeText || !jobDescription) {
      alert('Please upload a resume and enter a job description');
      return;
    }

    setIsAnalyzing(true);
    try {
      // Call backend API for analysis
      const result = await analyzeResumeAPI(resumeText, jobDescription);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis error:', error);
      alert(error.message || 'Error analyzing resume. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Layout>
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-12 md:py-20">
          {/* Header */}
          <div className="mb-16 text-center animate-fadeIn">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
              Resume Analyzer
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Compare your resume with job requirements and discover exactly which skills you need to highlight.
            </p>
          </div>

          {/* Loading State */}
          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-20">
              <LoadingSpinner />
              <p className="mt-6 text-lg text-gray-600 font-medium">Analyzing your resume...</p>
            </div>
          )}

          {/* Upload/Input Form */}
          {!analysis && !isAnalyzing && (
            <div className="max-w-4xl mx-auto animate-fadeIn">
              {/* Step 1: Upload Resume */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                    <span className="text-lg font-semibold text-blue-600">1</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Upload Your Resume</h2>
                </div>
                <ResumeUpload onResumeExtracted={handleResumeExtracted} />
                {resumeText && (
                  <div className="mt-4 flex items-center gap-2 text-green-600 font-medium animate-slideIn">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Resume uploaded successfully
                  </div>
                )}
              </div>

              {/* Step 2: Job Description */}
              <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8 hover:shadow-md transition-all duration-300 ${!resumeText ? 'opacity-50' : ''}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                    <span className="text-lg font-semibold text-blue-600">2</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Enter Job Description</h2>
                </div>
                <JobDescriptionInput
                  onJobDescriptionChange={handleJobDescriptionChange}
                  disabled={!resumeText}
                />
              </div>

              {/* Step 3: Analyze Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleAnalyze}
                  disabled={!resumeText || !jobDescription}
                  className={`px-10 py-4 rounded-lg font-semibold text-white text-lg transition-all duration-300 transform ${
                    !resumeText || !jobDescription
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:scale-105 active:scale-100'
                  }`}
                >
                  Generate Analysis
                </button>
              </div>
            </div>
          )}

          {/* Results Section */}
          {analysis && !isAnalyzing && (
            <div className="max-w-6xl mx-auto animate-fadeIn">
              <Results analysis={analysis} />
              <div className="mt-12 flex gap-4 justify-center">
                <button
                  onClick={() => {
                    setAnalysis(null);
                    setResumeText('');
                    setJobDescription('');
                  }}
                  className="px-8 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors font-semibold"
                >
                  Start Over
                </button>
                <button
                  onClick={() => setAnalysis(null)}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Try Another Job
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </Layout>
  );
}

export default App;
