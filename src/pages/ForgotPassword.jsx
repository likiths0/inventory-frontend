import { Link, useNavigate } from 'react-router-dom';


export default function ForgotPassword() {
    const navigate = useNavigate();

    const handleSendOtp = () => {
    console.log("Send OTP clicked");
    navigate('/password-success');
  };
  return (
    <div className="w-screen h-screen flex">
      {/* Left panel */}
      <div className="bg-blue-50 w-1/2 hidden md:flex items-center justify-center">
          <div className="flex flex-col items-center px-8 text-center">
            <h1 className="text-4xl font-bold font-poppins text-sky-700 mb-3">Welcome</h1>
            <p className="text-sm text-gray-600 max-w-xs">
              Manage your inventory effortlessly and stay in control of your stock.
            </p>
          </div>
        </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-10 bg-white">
        <div className="w-full max-w-md">
          <Link to="/"  className="text-sm text-blue-600 font-medium hover:underline hover:text-blue-800 transition-colors duration-200">
            &larr; Back
          </Link>

          <h2 className="text-2xl font-bold mb-2">Forgot Password</h2>
          <p className="text-sm text-gray-500 mb-6">
            Enter your email address. We’ll send your Email address to the admin to reset your password.
          </p>

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="yourname@aims.in"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button className="w-full bg-sky-700 text-white active:scale-95 transition-transform duration-100 py-2 rounded-lg hover:bg-sky-800 transition" onClick={handleSendOtp}>
            Send Request To Admin
          </button>
        </div>
      </div>
    </div>
  );
}
