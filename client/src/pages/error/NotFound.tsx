import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center space-y-4 bg-gray-50">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-16 h-16 text-red-500"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
        />
      </svg>
      <h2 className="text-xl font-semibold text-gray-700">No Data Found</h2>
      <p className="text-gray-500 text-sm text-center max-w-lg">
        Sorry, we couldn’t find what you were looking for. Please try again or
        go back to the homepage.
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-4 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary transition-all"
      >
        Go to Home
      </button>
    </div>
  );
};

export default NotFound;