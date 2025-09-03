import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {/* Mobile Wrapper */}
      <div className="w-full max-w-sm h-screen bg-gray-50 flex flex-col justify-end p-6">
        {/* Welcome Text */}
        <div className="text-left mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome to PopX
          </h1>
          <p className="mt-2 text-gray-500">
            lorem ipsum dolor sit amet, consectetur adipiscing elit
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => navigate("/create-account")}
            className="w-full py-3 text-white font-medium bg-purple-600 rounded-md shadow-md 
                       hover:bg-purple-700 transition duration-300 ease-in-out"
          >
            Create Account
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full py-3 font-medium text-purple-700 bg-purple-200 rounded-md shadow-sm 
                       hover:bg-purple-300 transition duration-300 ease-in-out"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

