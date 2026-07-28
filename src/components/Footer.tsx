import Container from "../common/Container";
import { Link } from "react-router-dom";
import Visa from "../assets/images/Visa.svg"
import Mastercard from "../assets/images/Mastercard.svg"
import Paypal from "../assets/images/Paypal.svg"
import Pay from "../assets/images/Pay.svg"
import gpay from "../assets/images/gpay.svg"
import CustomButton from "../common/CustomButton";
import { useState } from "react";
import CustomInput from "../common/CustomInput";

interface FormValues {
  email: string;
}

const Footer = () => {

  const [inputValue, setInputValue] = useState<FormValues>({
    email: ""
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
          <h3 className="w-full max-w-[551px] text-white text-[30px] md:text-[40px] font-bold leading-[35px] md:leading-[45px]">STAY UPTO DATE ABOUT OUR LATEST OFFERS</h3>
          <form className="flex flex-col justify-center w-full md:gap-[14px] gap-[12px] md:items-end">
            <CustomInput
              type="text"
              name="email"
              placeholder="Enter your email address"
              onchange={handleFormChange}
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
              <span className="font-bold text-black text-[28.85px] md:text-[33.45px]">SHOP.CO</span>
              <p className="text-[14px] mt-[25px] mb-[35px]">We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
              <div className="">

              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-[14px] md:text-4 text-[#000] mb-[26px]">Company</span>
              <ul className="flex flex-col gap-[13px]">
                <li>About</li>
                <li>Feature</li>
                <li>Work</li>
                <li>Career</li>
              </ul>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-4 text-[#000]  mb-[26px]">Help</span>
              <ul className="flex flex-col gap-[13px] whitespace-nowrap">
                <li>
                  <Link to="/contact" className="hover:text-black transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>Delivery Details</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-4 text-[#000]  mb-[26px]">FAQ</span>
              <ul className="flex flex-col gap-[13px] whitespace-nowrap">
                <li>Account</li>
                <li>Manage Deliveries</li>
                <li>Orders</li>
                <li>Payments</li>
              </ul>
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-4 text-[#000] mb-[26px]">Resources</span>
              <ul className="flex flex-col gap-[13px] whitespace-nowrap">
                <li>Free eBooks</li>
                <li>Development Tutorial</li>
                <li>How to - Blog</li>
                <li>Youtube Playlist</li>
              </ul>
            </div>
          </div>
          <div className="border-t w-full mb-[25px] border-black/10 w-full"></div>
          <div className="flex justify-between flex-col md:flex-row gap-5">
            <p>Shop.co © 2000-2023, All Rights Reserved</p>
            <div className="flex gap-3 items-center">
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]"><img src={Visa} alt="" /></div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]"><img src={Mastercard} alt="" /></div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]"><img src={Paypal} alt="" /></div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]"><img src={Pay} alt="" /></div>
              <div className="w-[46px] bg-white flex items-center justify-center h-[30.3px] rounded-[5.38]"><img src={gpay} alt="" /></div>
            </div>
          </div>
        </Container>
      </footer>
    </>

  );
};

export default Footer;
