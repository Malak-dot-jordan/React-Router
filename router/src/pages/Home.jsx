// src/pages/Home.jsx
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center space-y-6">
      <h1 className="text-4xl font-bold text-gray-800">Welcome to the Dashboard</h1>
      <p className="text-gray-600 text-lg">This is a protected page. Only logged in users can see it.</p>

      <div className="bg-white p-6 rounded-xl shadow-xl w-96 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">Your Dashboard</h2>
        <p className="text-gray-500">You can customize this page with widgets, stats, or your app content.</p>
      </div>
    </div>
  );
}