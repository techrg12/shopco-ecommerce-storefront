import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { CreateAccountFormValues } from "../../types/Form";
import CustomButton from "../../common/CustomButton";
import AuthLayout from "./AuthLayout";
import SocialLogin from "./SocialLogin";
import ControlledInput from "../../common/ControlledInput";
import { createAccountSchema } from "../../schemas/AuthSchema";
import { zodResolver } from "@hookform/resolvers/zod";

const CreateAccount = () => {
  const {
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<CreateAccountFormValues>({
    mode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      confirm_password: ""
    },
    resolver: zodResolver(createAccountSchema),
  })
  const onSubmit = (data: CreateAccountFormValues) => {
    console.log(data);
    reset();
  };

  return (
    <AuthLayout
      usePage="createAccount"
      title="Create an account"
      subtitle="Join us and start shopping for the latest trends."
    >
      <SocialLogin />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <ControlledInput
            name="first_name"
            control={control}
            type="text"
            placeholder="Jane"
            label="First name"
            errors={errors}
          />
          <ControlledInput
            name="last_name"
            control={control}
            type="text"
            placeholder="Doe"
            label="Last name"
            errors={errors}
          />
        </div>

        <ControlledInput
          name="email"
          control={control}
          type="text"
          placeholder="you@example.com"
          label="Email address"
          errors={errors}
        />

        <ControlledInput
          name="password"
          control={control}
          type="password"
          placeholder="At least 8 characters"
          label="Password"
          errors={errors}
        />

        <ControlledInput
          name="confirm_password"
          control={control}
          type="password"
          placeholder="Repeat your password"
          label="Confirm password"
          errors={errors}
        />

        {/* Terms Checkbox */}
        <label className="group flex cursor-pointer items-start gap-3 px-1 pt-1">
          <input
            type="checkbox"
            className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-ink"
          />
          <span className="text-sm leading-snug text-muted transition-colors select-none group-hover:text-ink">
            I agree to the{" "}
            <Link target="_blank" to="/terms" className="font-medium text-ink underline underline-offset-4">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link target="_blank" to="/privacy" className="font-medium text-ink underline underline-offset-4">
              Privacy Policy
            </Link>
          </span>
        </label>

        <CustomButton
          title="Create Account"
          type="submit"
          className="btn btn-primary btn-lg mt-2 w-full"
        />
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-ink underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default CreateAccount;
