import { FaCamera } from "react-icons/fa";

const Account = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {/* Mobile Wrapper */}
      <div className="w-full max-w-sm h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="border-b px-4 py-3">
          <h2 className="text-lg font-semibold text-gray-800">
            Account Settings
          </h2>
        </div>

        {/* Profile Section */}
        <div className="p-4 flex flex-col items-start">
          <div className="relative">
            <img
              src="profile.jpeg"
              alt="profile"
              className="w-16 h-16 rounded-full object-cover"
            />
            {/* Camera Icon Overlay */}
            <button className="absolute bottom-0 right-0 bg-purple-600 text-white p-1 rounded-full text-xs shadow-md">
              <FaCamera />
            </button>
          </div>

          {/* User Info */}
          <div className="mt-3">
            <h3 className="text-sm font-semibold text-gray-900">Marry Doe</h3>
            <p className="text-gray-600 text-xs mb-2">Marry@Gmail.Com</p>
            <p className="text-gray-700 text-sm leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
              Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
              Erat, Sed Diam
            </p>
            {/* Dashed Line */}
            <div className="border-b border-dashed border-gray-300 my-4 w-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;