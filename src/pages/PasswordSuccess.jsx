import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react"; 

export default function PasswordSuccess() {
  return (
    <div className="w-screen h-screen bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 shadow-xl text-center w-96">
        <div className="flex justify-center mb-4">
          <CheckCircle className="text-blue-600" size={48} />
        </div>
        <h2 className="text-xl font-semibold mb-2 text-gray-800">
          Email Sent To Admin Successfully
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Password reset request sent to admin. Please contact the admin for assistance.
        </p>
        <Link
          to="/"
          className="block bg-sky-700 text-white active:scale-95 transition-transform duration-100 py-2 rounded-lg hover:bg-sky-800 transition"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}
