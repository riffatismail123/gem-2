import React from "react";


const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-teal-200 via-white to-teal-100">
     
      <div className="text-center p-10">
        <h1 className="text-5xl font-extrabold text-teal-700">AI & its types</h1>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
          Let’s explore together!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          <div className="bg-teal-300 rounded-lg shadow-md overflow-hidden">
            <img
              src="ANI.jpg"
              alt="ANI"
              className="w-full h-48 object-cover"
            />
            <h2 className="text-xl font-semibold text-teal-700 p-4"> Designed to perform specific tasks. It operates within a pre-defined range.</h2>
          </div>

          <div className="bg-teal-300 rounded-lg shadow-md overflow-hidden">
            <img
              src="AGI.jpg"
              alt="AGI"
              className="w-full h-48 object-cover"
            />
            <h2 className="text-xl font-semibold text-teal-700 p-4"> Theoretical AI that possess human-level consciousness and intelligence.</h2>
          </div>

          <div className="bg-teal-300 rounded-lg shadow-md overflow-hidden">
            <img
              src="ASI.jpg"
              alt="ASI"
              className="w-full h-48 object-cover"
            />
            <h2 className="text-xl font-semibold text-teal-700 p-4"> AI that surpasses human intelligence across all cognitive tasks
            from problem-solving to decision-making.</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;