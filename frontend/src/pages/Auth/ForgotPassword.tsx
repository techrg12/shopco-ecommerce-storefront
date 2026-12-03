import { Link } from "react-router-dom";
import { ArrowLeft, KeyRound } from "lucide-react";
import AuthLayout from "./AuthLayout";
import { useForm } from "react-hook-form";
import type { ForgotPasswordFormValues } from "../../types/Form";
import ControlledInput from "../../common/ControlledInput";
import CustomButton from "../../common/CustomButton";
import { forgotPasswordSchema } from "../../schemas/AuthSchema";
import { zodResolver } from "@hookform/resolvers/zod";

const ForgotPassword = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
    reset
  } = useForm<ForgotPasswordFormValues>({
    mode: "onChange",
    defaultValues: {
      email: ""
    },
    resolver: zodResolver(forgotPasswordSchema)
  });

  const onFormSubmit = (data: ForgotPasswordFormValues) => {
    console.log(data);
    reset();
  };

  return (
    <AuthLayout
      usePage="forgotPassword"
      title="Forgot password?"
      subtitle="Enter your email address and we'll send you a link to reset your password."
    >
      <span className="-order-1 mb-6 flex size-14 items-center justify-center rounded-2xl bg-mist">
        <KeyRound className="size-6" />
      </span>

      <form className="space-y-5" onSubmit={handleSubmit(onFormSubmit)} noValidate>
        <ControlledInput
          type="email"
          name="email"
          control={control}
          label="Email address"
          placeholder="you@example.com"
          errors={errors}
        />

        <CustomButton
          type="submit"
          title="Send Reset Link"
          className="btn btn-primary btn-lg w-full"
        />
      </form>

      <Link
        to="/login"
        className="mx-auto mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4" />
        Back to Sign In
      </Link>
    </AuthLayout>
  );
};

export default ForgotPassword;
