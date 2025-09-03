import { useState } from "react";

export default function CreateAccount() {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
      {/* Mobile App Container */}
      <div className="w-full max-w-sm h-screen bg-gray-50 rounded-xl shadow-lg flex flex-col">
        {/* Content Container with scrolling */}
        <div className="p-6 flex-grow overflow-y-auto">
          {/* Heading */}
          <h1 className="text-2xl font-bold text-gray-900 mb-6 leading-snug">
            Create your PopX <br /> Account
          </h1>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-gray-50 px-1 text-sm font-semibold text-purple-600">
                Full Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your Full Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
              />
            </div>

            {/* Phone Number */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-gray-50 px-1 text-sm font-semibold text-purple-600">
                Phone Number<span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="Enter your Phone number"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-gray-50 px-1 text-sm font-semibold text-purple-600">
                Email Address<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-gray-50 px-1 text-sm font-semibold text-purple-600">
                Password<span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder="Enter your Password"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:outline-none"
                required
              />
            </div>

            {/* Company Name */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-gray-50 px-1 text-sm font-semibold text-purple-600">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Enter your Company Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>

            {/* Radio Buttons */}
            <div>
              <p className="text-gray-700 font-medium mb-2">Are you an Agency?</p>
              <div className="flex items-center space-x-6">
                <label className="flex items-center space-x-2 text-gray-700">
                  <input type="radio" name="agency" value="yes" />
                  <span>Yes</span>
                </label>
                <label className="flex items-center space-x-2 text-gray-700">
                  <input type="radio" name="agency" value="no" />
                  <span>No</span>
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Fixed Button at Bottom */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleSubmit}
            className="w-full py-3 text-white bg-purple-600 rounded-md shadow-md 
                       hover:bg-purple-700 transition duration-300 ease-in-out"
          >
            Create Account
          </button>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center animate-fadeInUp">
            <h2 className="text-xl font-bold text-purple-600 mb-2">Success 🎉</h2>
            <p className="text-gray-600 mb-4">
              Your account has been created successfully!
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="w-full py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}