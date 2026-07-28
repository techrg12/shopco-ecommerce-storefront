import React from "react";
import { Link } from "react-router-dom";
import authBanner from "../../assets/images/auth_banner.png";

const CreateAccount = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Column: Image Banner (Sticky, full viewport height on desktop) */}
        <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-neutral-900 flex-col justify-between p-12 text-white h-screen sticky top-0">
          <img
            src={authBanner}
            alt="Auth Banner"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-85 transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
          
          {/* Logo Overlay */}
          <Link to="/" className="z-10 hover:opacity-90 transition-opacity">
            <span className="text-3xl font-extrabold tracking-widest text-white">SHOP.CO</span>
          </Link>
          
          {/* Content Overlay */}
          <div className="z-10 mt-auto">
            <h2 className="text-3xl font-bold leading-tight mb-4">
              Join the SHOP.CO Community
            </h2>
            <p className="text-neutral-300 text-sm max-w-md leading-relaxed">
              Sign up today to receive early access to new arrivals, member-only discounts, and a personalized shopping experience tailored to your style.
            </p>
          </div>
        </div>

        {/* Right Column: Form Container */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center px-6 py-12 sm:px-12 md:px-20 lg:px-24 bg-white min-h-screen">
          <div className="w-full max-w-[440px]">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3.5xl sm:text-4xl font-extrabold text-black tracking-tight mb-2.5">
                Create an Account
              </h1>
              <p className="text-neutral-500 text-sm sm:text-base leading-normal">
                Join us and start shopping for the latest trends.
              </p>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                type="button"
                className="flex items-center justify-center gap-2.5 px-4 py-3.5 border border-neutral-200 rounded-full hover:bg-neutral-50 active:scale-[0.98] transition-all cursor-pointer font-medium text-sm text-neutral-800"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.107C18.422 2.064 15.652 1 12.24 1c-6.076 0-11 4.924-11 11s4.924 11 11 11c6.34 0 10.557-4.46 10.557-10.74 0-.72-.08-1.272-.176-1.785H12.24z"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2.5 px-4 py-3.5 border border-neutral-200 rounded-full hover:bg-neutral-50 active:scale-[0.98] transition-all cursor-pointer font-medium text-sm text-neutral-800"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94.12.02.24.03.36.03.9 0 2.02-.55 2.46-1.36z" />
                </svg>
                Apple
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-100"></div>
              </div>
              <span className="relative px-4 text-xs font-semibold uppercase tracking-wider text-neutral-400 bg-white">
                Or sign up with email
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-neutral-800 mb-2 block px-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-5 py-3.5 bg-[#F0F0F0] border-0 rounded-full text-black placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-neutral-800 mb-2 block px-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-5 py-3.5 bg-[#F0F0F0] border-0 rounded-full text-black placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-neutral-800 mb-2 block px-1">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Create a password"
                  className="w-full px-5 py-3.5 bg-[#F0F0F0] border-0 rounded-full text-black placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-neutral-800 mb-2 block px-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="w-full px-5 py-3.5 bg-[#F0F0F0] border-0 rounded-full text-black placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
                  required
                />
              </div>

              {/* Terms Checkbox */}
              <div className="pt-1 px-1">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 rounded border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
                    required
                  />
                  <span className="text-sm font-medium text-neutral-600 group-hover:text-black transition-colors select-none leading-tight">
                    I agree to the{" "}
                    <a href="#terms" onClick={(e) => e.preventDefault()} className="text-black font-semibold hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-black font-semibold hover:underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white font-bold rounded-full transition-all duration-200 active:scale-[0.98] shadow-md hover:shadow-lg mt-6 cursor-pointer text-sm"
              >
                Create Account
              </button>
            </form>

            {/* Footer text */}
            <p className="text-center text-sm text-neutral-600 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-black font-extrabold hover:underline transition-all"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
