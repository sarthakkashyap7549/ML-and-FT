const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
  'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'or', 'that',
  'the', 'to', 'was', 'will', 'with', 'if', 'this', 'but', 'we',
  'you', 'your', 'they', 'them', 'their', 'have', 'had', 'do',
  'does', 'did', 'such', 'no', 'not', 'all', 'each', 'every',
  'both', 'what', 'which', 'who', 'when', 'where', 'why', 'how',
  'can', 'could', 'should', 'would', 'may', 'might', 'must',
  'job', 'role', 'position', 'work', 'required', 'preferred',
  'skills', 'ability', 'experience', 'years', 'year', 'day', 'days',
  'week', 'weeks', 'month', 'months', 'include', 'includes'
]);

/**
 * Extract keywords from text
 * @param {string} text - Text to extract keywords from
 * @returns {Set<string>} Set of unique keywords
 */
function extractKeywords(text) {
  if (!text || typeof text !== 'string') return new Set();

  // Convert to lowercase and split into words
  const words = text.toLowerCase().split(/\W+/);

  // Filter: remove stopwords and short words, keep only 3+ characters
  const keywords = words
    .filter(word => word.length >= 3 && !STOPWORDS.has(word))
    .reduce((set, word) => {
      set.add(word);
      return set;
    }, new Set());

  return keywords;
}

/**
 * Check if a keyword appears in the resume text
 * @param {string} resumeText - Resume text to search in
 * @param {string} keyword - Keyword to search for
 * @returns {boolean} True if keyword is found
 */
function keywordExists(resumeText, keyword) {
  if (!resumeText || !keyword) return false;
  const lowerResume = resumeText.toLowerCase();
  // Use word boundaries to match whole words
  const regex = new RegExp(`\\b${keyword}\\b`);
  return regex.test(lowerResume);
}

/**
 * Analyze resume against job description
 * @param {string} resumeText - Extracted resume text
 * @param {string} jobDescriptionText - Job description text
 * @returns {Object} Analysis result with matched/missing keywords and score
 */
export function analyzeResume(resumeText, jobDescriptionText) {
  if (!resumeText || !jobDescriptionText) {
    return {
      matchedKeywords: [],
      missingKeywords: [],
      matchScore: 0,
      totalKeywords: 0,
      matchedCount: 0
    };
  }

  // Extract keywords from job description
  const jobKeywords = extractKeywords(jobDescriptionText);

  // Separate keywords into matched and missing
  const matchedKeywords = [];
  const missingKeywords = [];

  jobKeywords.forEach(keyword => {
    if (keywordExists(resumeText, keyword)) {
      matchedKeywords.push(keyword);
    } else {
      missingKeywords.push(keyword);
    }
  });

  // Calculate match score as percentage
  const totalKeywords = jobKeywords.size;
  const matchedCount = matchedKeywords.length;
  const matchScore = totalKeywords > 0 
    ? Math.round((matchedCount / totalKeywords) * 100)
    : 0;

  return {
    matchedKeywords: matchedKeywords.sort(),
    missingKeywords: missingKeywords.sort(),
    matchScore,
    totalKeywords,
    matchedCount
  };
}

/**
 * Get detailed analysis summary
 * @param {Object} analysis - Analysis result from analyzeResume
 * @returns {string} Human-readable summary
 */
export function getAnalysisSummary(analysis) {
  return `
Resume Analysis:
- Match Score: ${analysis.matchScore}%
- Keywords Matched: ${analysis.matchedCount}/${analysis.totalKeywords}
- Matched Keywords (${analysis.matchedKeywords.length}): ${analysis.matchedKeywords.slice(0, 10).join(', ')}${analysis.matchedKeywords.length > 10 ? '...' : ''}
- Missing Keywords (${analysis.missingKeywords.length}): ${analysis.missingKeywords.slice(0, 10).join(', ')}${analysis.missingKeywords.length > 10 ? '...' : ''}
  `.trim();
}
