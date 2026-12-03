import { Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import SocialLogin from "./SocialLogin";
import ControlledInput from "../../common/ControlledInput";
import { useForm } from "react-hook-form";
import type { LoginFormValues } from "../../types/Form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAccountSchema } from "../../schemas/AuthSchema";
import ControlledCheckbox from "../../common/ControlledCheckbox";
import CustomButton from "../../common/CustomButton";

const Login = () => {

  const {
    handleSubmit,
    control,
    formState: { errors }
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      remember_me: false
    },
    resolver: zodResolver(loginAccountSchema)
  })

  const onSubmit = (data: LoginFormValues) => {
    console.log(data, "dataxxx")
  };

  return (
    <AuthLayout
      usePage="login"
      title="Welcome back"
      subtitle="Please enter your credentials to access your account."
    >
      <SocialLogin usePage="login" />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <ControlledInput
          type="text"
          name="email"
          control={control}
          label="Email address"
          placeholder="you@example.com"
          errors={errors}
        />
        <ControlledInput
          type="password"
          name="password"
          control={control}
          label="Password"
          placeholder="Enter your password"
          errors={errors}
        />

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between px-1">
          <ControlledCheckbox
            name="remember_me"
            control={control}
            label="Remember me"
            errors={errors}
          />
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <CustomButton
          type="submit"
          title="Sign In"
          className="btn btn-primary btn-lg mt-2 w-full"
        />
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-ink underline-offset-4 hover:underline">
          Sign up for free
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
