import type { Control, FieldErrors, FieldValues, Path } from "react-hook-form";

export interface FormValues {
  email: string;
}

export interface CreateAccountFormValues {
  first_name: string,
  last_name: string,
  email: string,
  password: string,
  confirm_password: string
}

export interface LoginFormValues {
  email: string,
  password: string,
  remember_me?: boolean
}

export interface ControlledInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  type?: string;
  placeholder?: string;
  errors: FieldErrors<T>;
  label?: string;
}

export interface ForgotPasswordFormValues {
  email: string
}
export interface CheckoutFormValues {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface AddressFormValues {
  label: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
