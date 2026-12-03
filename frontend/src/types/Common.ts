import type { ReactNode } from "react";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface LayoutProps {
  children: ReactNode;
}

export interface Props {
  children: React.ReactNode
}

export interface colorProps {
  selectColor: string,
  handleColorChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  items: {
    value: string,
    name: string
  }
}

export interface ButtonProps {
  className?: string;
  type: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  title: string | number | React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | string;
  disabled?: boolean;
  ariaLabel?: string;
}

export interface CustomDropdownProps {
  options?: string[];
  className?: string;
  name?: string;
  onchange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export interface InputProps {
  id?: string;
  name?: string;
  type?: string;
  className?: string;
  placeholder?: string;
  hasPreIcon?: boolean;
  value?: string;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface CustomRadioProps {
  name: string,
  value: string,
  label?: boolean,
  labelText?: string,
  checked?: boolean,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  className?: string
}

export interface Size {
  selectSize: string,
  handleSizeChange: (title: string) => void,
  items: {
    value: string,
    title: string,
  }
}

export interface StarRatingProps {
  rating: number
  maxstars?: number
  showRating?: boolean
}

export interface AuthBannerProps {
  usePage?: string;
}

export interface CheckBoxProps {
  checked?: boolean,
  name: string,
  error?: string,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  className?: string
}

export interface PageTransitionProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties
}

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface QuantityStepperProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  size?: "sm" | "md";
}

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface SortSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export type Theme = "light" | "dark";

export interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface AddressState {
  addresses: Address[];
  defaultAddressId: string | null;
  addAddress: (address: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}
