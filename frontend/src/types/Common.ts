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
}

export interface CustomDropdownProps {
  options?: string[];
  className?: string;
  name?: string;
  onchange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export interface InputProps {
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