import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import Logo from "../../assets/logo.jpg";
import Input from "../../components/forms/Input";
import PasswordInput from "../../components/forms/PasswordInput";
import { useCreate } from "../../hooks/useCreate";
import { useAuthStore } from "../../store/authStore";

interface LoginFormData {
  userId: string;
  password: string;
}

interface LoginResponse {
  message: string;
  token: string;
}

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const { mutateAsync } = useCreate({
    endpoint: "/auth/login",
  });

  const onSubmit = (data: { userId: string; password: string }) => {
    mutateAsync({
      userId: data.userId,
      password: data.password,
    }).then((res) => {
      const response = res as LoginResponse;
      login(response?.token);
      toast.success("Logged in successfully");
      navigate("/home");
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-6 px-4 bg-primary-background ">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-14 max-w-6xl">
        {/* Left Section */}
        <div className="text-center lg:text-left">
          <div className="mx-auto lg:mx-0">
            <img
              src={Logo}
              alt="Organization Logo"
              className="w-24 h-24 mx-auto mb-4"
            />
            <h1 className="text-2xl lg:text-3xl xl:text-4xl text-primary text-center font-bold break-words">
              ஒளிரும் வாழ்வு அமைப்பு ஒட்டுசுட்டான்
            </h1>
          </div>

          <h2 className="text-lg lg:text-xl xl:text-2xl text-center font-extrabold leading-[1.4] text-gray-800 mt-4 break-words">
            Login for Management Access
          </h2>
          <p className="text-sm lg:text-base mt-4 text-center text-gray-800 break-words">
            Seamlessly manage and oversee the organization's operations with our
            secure and efficient login system.
          </p>
        </div>

        {/* Right Section */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-md w-full bg-white shadow-lg rounded-lg p-6"
        >
          <h3 className="text-gray-800 text-2xl lg:text-3xl font-extrabold mb-6">
            Sign in
          </h3>

          <div className="space-y-4">
            <Input
              label="User ID"
              name="userId"
              placeholder="Enter your User ID"
              register={register}
              error={errors.userId}
              rules={{
                required: "User ID is required",
              }}
            />
            <PasswordInput
              label="Password"
              name="password"
              register={register}
              error={errors.password}
              placeholder="Enter your password"
              rules={{ required: "Password is required" }}
            />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-3 block text-sm text-gray-800"
                >
                  Remember me
                </label>
              </div>
              {/* <div className="text-sm">
                <Link
                  to="/forgot-password"
                  className="text-primary hover:text-primary-dark font-semibold"
                >
                  Forgot your password?
                </Link>
              </div> */}
            </div>
          </div>

          <div className="mt-6">
            <button
              type="submit"
              className="w-full py-3 text-sm lg:text-base font-semibold rounded text-white bg-primary hover:bg-primary-dark focus:outline-none"
            >
              Log in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
