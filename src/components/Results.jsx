export default function Results({ analysis }) {
  if (!analysis) {
    return null;
  }

  const { matchScore, matchedKeywords, missingKeywords, totalKeywords, matchedCount, similarityScore, explanation } = analysis;

  return (
    <div className="w-full animate-fadeIn">
      {/* Header */}
      <div className="mb-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Analysis Results</h2>
        <p className="text-lg text-gray-600">Your resume matches {matchedCount} out of {totalKeywords} required keywords</p>
      </div>

      {/* Match Score Card */}
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50 border border-blue-200 rounded-xl p-10 mb-10 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="text-center mb-8">
          <div className="text-7xl md:text-8xl font-bold text-indigo-600 mb-3 tracking-tight">
            {matchScore}%
          </div>
          <p className="text-xl text-gray-700 font-semibold">Overall Match Score</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden mb-6">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out ${
              matchScore >= 80
                ? 'bg-gradient-to-r from-green-400 to-green-500'
                : matchScore >= 60
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                : 'bg-gradient-to-r from-red-400 to-red-500'
            }`}
            style={{ width: `${matchScore}%` }}
          />
        </div>

        {/* Score Interpretation */}
        <div className="text-center">
          <p className={`text-lg font-semibold ${
            matchScore >= 80
              ? 'text-green-700'
              : matchScore >= 60
              ? 'text-yellow-700'
              : 'text-red-700'
          }`}>
            {matchScore >= 80
              ? '✓ Excellent match - You\'re a strong candidate'
              : matchScore >= 60
              ? '◐ Good match - Address key skill gaps'
              : '✗ Fair match - Build core competencies'}
          </p>
        </div>

        {/* ML Analysis Explanation */}
        {explanation && (
          <div className="mt-8 p-4 bg-white border-l-4 border-indigo-500 rounded">
            <p className="text-sm font-semibold text-indigo-900 mb-2">📊 ML Analysis Insight</p>
            <p className="text-gray-700">{explanation}</p>
            {similarityScore !== undefined && (
              <p className="text-xs text-gray-600 mt-3">Semantic similarity: <span className="font-semibold">{similarityScore.toFixed(1)}%</span></p>
            )}
          </div>
        )}
      </div>

      {/* Matched Keywords */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-green-100 text-green-600 text-sm font-bold">
            ✓
          </span>
          Matched Keywords ({matchedKeywords.length})
        </h3>
        {matchedKeywords.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {matchedKeywords.map((keyword, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-2 bg-green-50 border border-green-300 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-sm transition-all duration-300 hover:border-green-400"
              >
                <svg
                  className="h-4 w-4 text-green-600 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {keyword}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-base">No keywords matched yet</p>
        )}
      </div>

      {/* Missing Keywords */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-red-100 text-red-600 text-sm font-bold">
            ✕
          </span>
          Missing Keywords ({missingKeywords.length})
        </h3>
        {missingKeywords.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {missingKeywords.map((keyword, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-2 bg-red-50 border border-red-300 text-red-700 px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-sm transition-all duration-300 hover:border-red-400"
              >
                <svg
                  className="h-4 w-4 text-red-600 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                {keyword}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-green-700 text-base font-semibold">✓ All keywords matched! You\'re a perfect fit.</p>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
        <div className="text-center p-6 bg-white rounded-lg border border-gray-100 hover:border-indigo-200 hover:shadow-sm transition-all duration-300">
          <p className="text-4xl font-bold text-indigo-600 mb-2">{matchedKeywords.length}</p>
          <p className="text-sm font-semibold text-gray-600">Matched</p>
        </div>
        <div className="text-center p-6 bg-white rounded-lg border border-gray-100 hover:border-red-200 hover:shadow-sm transition-all duration-300">
          <p className="text-4xl font-bold text-red-600 mb-2">{missingKeywords.length}</p>
          <p className="text-sm font-semibold text-gray-600">Missing</p>
        </div>
        <div className="text-center p-6 bg-white rounded-lg border border-gray-100 hover:border-gray-300 hover:shadow-sm transition-all duration-300">
          <p className="text-4xl font-bold text-gray-900 mb-2">{totalKeywords}</p>
          <p className="text-sm font-semibold text-gray-600">Total</p>
        </div>
      </div>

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

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
