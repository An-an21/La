import React from 'react';

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to BrainQuest 🧠</h1>
        <p className="text-lg max-w-2xl mb-8">
          Challenge your mind with fun quizzes, sharpen your memory, and explore endless topics designed to make learning exciting!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-100 transition">
            Start a Quiz
          </button>
          <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 md:px-16">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose BrainQuest?</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">🧩 Interactive Quizzes</h3>
            <p>Engage in dynamic quizzes that adapt to your skill level and help you grow through fun challenges.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">📊 Track Progress</h3>
            <p>Monitor your performance with insightful stats and achievements that motivate you to keep learning.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">🌍 Explore Topics</h3>
            <p>Dive into quizzes from science to history — curated to spark curiosity and expand your knowledge base.</p>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-indigo-600 text-white py-14 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Ready to test your brain?</h2>
        <p className="mb-6 text-lg">Join thousands of learners who are leveling up with BrainQuest.</p>
        <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-100 transition">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} BrainQuest. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
