import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import Input from "../../components/forms/Input";

interface ForgotPasswordData {
  email: string;
}

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordData>();
  const navigate = useNavigate();

  const onSubmit = (data: { email: string }) => {
    console.log(data);
    // Add logic for sending the reset password link (e.g., via an API)
    navigate("/login"); // Redirect after submission
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-primary-background">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg mx-2">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Forgot Your Password?
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Email"
            name="email"
            placeholder="Enter your email"
            register={register}
            error={errors.email}
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email address",
              },
            }}
          />
          <button
            type="submit"
            className="w-full px-4 py-2 text-white bg-primary rounded-lg shadow hover:bg-primary-dark focus:ring-4 focus:ring-primary focus:ring-opacity-50"
          >
            Send Reset Link
          </button>
        </form>

        <div className="flex justify-center items-center mt-4 text-sm text-gray-600">
          <p>
            Remembered your password?{" "}
            <Link to="/login" className="text-primary hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;