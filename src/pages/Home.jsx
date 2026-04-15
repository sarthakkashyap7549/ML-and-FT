import ResumeUpload from '../components/ResumeUpload';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Upload Your Resume</h2>
          <p className="text-lg text-gray-600 mb-8">
            Start by uploading your resume to analyze your skills and achievements.
          </p>
          <ResumeUpload />
        </div>
      </div>
    </main>
  );
}
