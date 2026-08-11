import Container from "../common/Container";
import { Link } from "react-router-dom";
import Visa from "../assets/images/Visa.svg";
import Mastercard from "../assets/images/Mastercard.svg";
import Paypal from "../assets/images/Paypal.svg";
import Pay from "../assets/images/Pay.svg";
import gpay from "../assets/images/gpay.svg";
import CustomButton from "../common/CustomButton";
import { useState } from "react";
import CustomInput from "../common/CustomInput";
import type { FormValues } from "../types/Form";

const Footer = () => {
  const [inputValue, setInputValue] = useState<FormValues>({
    email: "",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  return (
    <>
      {/* STAY UPTO DATE ABOUT OUR LATEST OFFERS */}
      <Container>
        <div className="bg-black flex flex-col md:flex-row gap-10 rounded-[20px] items-center justify-between px-[24px] py-[32px] md:px-[36px] md:py-[64px]">
          <h3 className="w-full max-w-[551px] text-white text-[30px] md:text-[40px] font-bold leading-[35px] md:leading-[45px]">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h3>
          <form className="flex flex-col justify-center w-full md:gap-[14px] gap-[12px] md:items-end">
            <CustomInput
              type="text"
              name="email"
              placeholder="Enter your email address"
              value={inputValue.email}
              onChange={(e) => handleFormChange(e)}
              className="bg-white text-[14px] md:text-[16px] px-4 py-3 rounded-[62px] md:w-[349px] w-full"
            />
            <CustomButton
              type="submit"
              title="Subscribe to Newsletter"
              className="bg-white text-[14px] md:text-[16px] px-3 py-3 rounded-[62px] md:w-[349px] w-full"
            />
          </form>
        </div>
      </Container>
      <footer className="footer w-full mt-[50px] pb-[80px] bg-[#F0F0F0]">
        <Container>
          <div className="grid grid-cols-1 md:rid-cols-3 lg:grid-cols-5 md:gap-[110.5px] gap-10 py-[50px]">
            <div className="w-full md:max-w-[248px]">
              <span className="font-bold text-black text-[28.85px] md:text-[33.45px]">
                SHOP.CO
              </span>
              <p className="text-[14px] mt-[25px] mb-[35px]">
                We have clothes that suits your style and which you’re proud to
                wear. From women to men.
              </p>
              <div className=""></div>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-[14px] md:text-4 text-[#000] mb-[26px]">
                Company
              </span>
              <ul className="flex flex-col gap-[13px]">
                <li>
                  <Link to="/about" className="hover:text-black transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/features" className="hover:text-black transition-colors">
                    Feature
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="hover:text-black transition-colors">
                    Work
                  </Link>
                </li>
                <li>
                  <Link to="/career" className="hover:text-black transition-colors">
                    Career
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-4 text-[#000]  mb-[26px]">
                Help
              </span>
              <ul className="flex flex-col gap-[13px] whitespace-nowrap">
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-black transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/delivery-details" className="hover:text-black transition-colors">
                    Delivery Details
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-black transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-black transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-4 text-[#000]  mb-[26px]">
                FAQ
              </span>
              <ul className="flex flex-col gap-[13px] whitespace-nowrap">
                <li>
                  <Link to="/account" className="hover:text-black transition-colors">
                    Account
                  </Link>
                </li>
                <li>
                  <Link to="/manage-deliveries" className="hover:text-black transition-colors">
                    Manage Deliveries
                  </Link>
                </li>
                <li>
                  <Link to="/orders" className="hover:text-black transition-colors">
                    Orders
                  </Link>
                </li>
                <li>
                  <Link to="/payments" className="hover:text-black transition-colors">
                    Payments
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-4 text-[#000] mb-[26px]">
                Resources
              </span>
              <ul className="flex flex-col gap-[13px] whitespace-nowrap">
                <li>
                  <Link to="/ebooks" className="hover:text-black transition-colors">
                    Free eBooks
                  </Link>
                </li>
                <li>
                  <Link to="/tutorials" className="hover:text-black transition-colors">
                    Development Tutorial
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-black transition-colors">
                    How to - Blog
                  </Link>
                </li>
                <li>
                  <Link to="/youtube" className="hover:text-black transition-colors">
                    Youtube Playlist
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t w-full mb-[25px] border-black/10 w-full"></div>
          <div className="flex justify-between flex-col md:flex-row gap-5">
            <p>Shop.co © 2000-2023, All Rights Reserved</p>
            <div className="flex gap-3 items-center">
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Visa} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Mastercard} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Paypal} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={Pay} alt="" />
              </div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]">
                <img src={gpay} alt="" />
              </div>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
};

export default Footer;
