import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Send resume and job description to backend for analysis
 * @param {string} resumeText - Extracted resume text
 * @param {string} jobDescription - Job description text
 * @returns {Promise<Object>} Analysis result from backend
 */
export async function analyzeResumeAPI(resumeText, jobDescription) {
  try {
    const response = await apiClient.post('/analyze', {
      resume_text: resumeText,
      job_description: jobDescription,
    });
    
    return {
      matchScore: response.data.score,
      matchedKeywords: response.data.matched || [],
      missingKeywords: response.data.missing || [],
      totalKeywords: (response.data.matched || []).length + (response.data.missing || []).length,
      matchedCount: (response.data.matched || []).length,
      similarityScore: response.data.similarity_score || 0,
      explanation: response.data.explanation || '',
    };
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(
      error.response?.data?.detail || 
      'Failed to analyze resume. Please check your connection and try again.'
    );
  }
}

/**
 * Health check for backend
 * @returns {Promise<boolean>} True if backend is healthy
 */
export async function checkBackendHealth() {
  try {
    const response = await apiClient.get('/health');
    return response.status === 200;
  } catch (error) {
    console.error('Backend health check failed:', error);
    return false;
  }
}
