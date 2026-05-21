import React from "react";

function Showdata({ users }) {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
        User List
      </h1>
      {/* User Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition duration-300"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              {user.name}
            </h2>

            <p className="text-gray-600 mb-2">
              <span className="font-medium">Email:</span> {user.email}
            </p>

            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Showdata;