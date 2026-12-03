import Container from "../common/Container";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import Visa from "../assets/images/Visa.svg";
import Mastercard from "../assets/images/Mastercard.svg";
import Paypal from "../assets/images/Paypal.svg";
import Pay from "../assets/images/Pay.svg";
import gpay from "../assets/images/gpay.svg";
import CustomButton from "../common/CustomButton";
import { useState } from "react";
import { toast } from "sonner";
import CustomInput from "../common/CustomInput";
import type { FormValues } from "../types/Form";
import { newsletterSchema } from "../schemas/CheckoutSchema";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Features", to: "/features" },
      { label: "Works", to: "/work" },
      { label: "Career", to: "/career" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "Delivery Details", to: "/delivery-details" },
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy" },
    ],
  },
  {
    title: "FAQ",
    links: [
      { label: "Account", to: "/account" },
      { label: "Manage Deliveries", to: "/manage-deliveries" },
      { label: "Orders", to: "/orders" },
      { label: "Payments", to: "/payments" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Free eBooks", to: "/ebooks" },
      { label: "Development Tutorial", to: "/tutorials" },
      { label: "How to - Blog", to: "/blog" },
      { label: "Youtube Playlist", to: "/youtube" },
    ],
  },
];

const paymentMethods = [
  { src: Visa, alt: "Visa" },
  { src: Mastercard, alt: "Mastercard" },
  { src: Paypal, alt: "PayPal" },
  { src: Pay, alt: "Apple Pay" },
  { src: gpay, alt: "Google Pay" },
];

const Footer = () => {
  const [inputValue, setInputValue] = useState<FormValues>({
    email: "",
  });

  const [emailError, setEmailError] = useState("");

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setEmailError("");
    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = newsletterSchema.safeParse(inputValue);
    if (!result.success) {
      setEmailError(result.error.issues[0]?.message ?? "Invalid email address");
      return;
    }
    toast.success("You're subscribed!", { description: `We'll send our latest offers to ${result.data.email}.` });
    setInputValue({ email: "" });
  };


  return (
    <footer className="mt-24">
      {/* Newsletter */}
      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-4xl bg-ink px-6 py-10 md:px-14 md:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-accent/30 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow mb-3 text-white/50">Newsletter</p>
              <h3 className="font-display text-[30px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[44px]">
                Stay up to date with our latest offers
              </h3>
            </div>
            <form
              className="flex w-full flex-col gap-3 sm:flex-row sm:items-start lg:max-w-md"
              onSubmit={handleSubscribe}
              noValidate
            >
              <div className="flex-1">
                <div className="relative">
                  <Mail aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 z-10 size-[18px] -translate-y-1/2 text-muted" />
                  <CustomInput
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={inputValue.email}
                    onChange={(e) => handleFormChange(e)}
                    className={`h-12 w-full rounded-full bg-white pr-4 pl-11 text-sm text-ink placeholder:text-muted focus:ring-4 focus:ring-white/20 focus:outline-none ${emailError ? "ring-2 ring-accent" : ""}`}
                  />
                </div>
                {emailError && <p className="mt-2 px-4 text-[13px] text-accent" role="alert">{emailError}</p>}
              </div>
              <CustomButton
                type="submit"
                title="Subscribe"
                className="btn btn-light h-12"
              />
            </form>
          </div>
        </div>
      </Container>

      <div className="-mt-24 bg-mist pt-36 pb-10">
        <Container>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-6 lg:gap-12">
            <div className="col-span-2">
              <Link to="/" className="font-display text-3xl font-extrabold tracking-[-0.04em]">
                SHOP.CO
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                We have clothes that suit your style and which you're proud to
                wear. From women to men.
              </p>
            </div>
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="eyebrow mb-5 text-ink">{column.title}</h4>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="link-underline text-sm text-muted transition-colors hover:text-ink">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
            <p className="text-[13px] text-muted">
              Shop.co © 2000-{new Date().getFullYear()}, All Rights Reserved
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {paymentMethods.map((method) => (
                <div
                  key={method.alt}
                  className="flex h-8 w-12 items-center justify-center rounded-md border border-line bg-white"
                  title={method.alt}
                >
                  <img src={method.src} alt={method.alt} className="max-h-4" />
                </div>
              ))}
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="btn-icon ml-2 border border-line bg-white" aria-label="Back to top">
                <ArrowUpRight className="size-4 -rotate-45" />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
