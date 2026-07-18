import { Link } from "react-router-dom";
import CustomInput from "../common/CustomInput";
import Container from "../common/Container";
import cart from "../assets/images/carticon.svg";
import user from "../assets/images/usericon.svg";
import useCartStore from "../stores/CartStore";

const Header = () => {
  const cartItems = useCartStore((state) => state.cart);

  return (
    <header className="sticky top-0 z-100 border-b border-(--border) bg-white">
      <div className="bg-black h-9.5 flex justify-center items-center">
        <p className="text-[12px] md:text-[14px] text-white ">
          Sign up and get 20% off to your first order. Sign Up Now
        </p>
      </div>
      <Container className="flex items-center h-[76px] my-6 gap-[40px]">
        <Link
          to="/"
          className="text-xl font-semibold text-(--text-h) no-underline"
        >
          <span className="text-[25.2px] md:text-[32px] text-black font-bold">SHOP.CO</span>
        </Link>
        {/* For desktop */}
        <nav className="hidden md:flex">
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            <li className="whitespace-nowrap flex gap-2 items-center ">
              <Link className="text-[16px] text-black" to="/shop">
                Shop{" "}
              </Link>
              <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" className="w-4 h-4 mt-0.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </li>
            <li className="whitespace-nowrap">
              <Link className="text-[16px] text-black" to="/shop">
                {" "}
                On Sale{" "}
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link className="text-[16px] text-black" to="/shop">
                {" "}
                New Arrivals{" "}
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link className="text-[16px] text-black" to="/shop">
                {" "}
                Brands{" "}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="w-full ml-auto">
          <CustomInput
            className="h-12 w-full bg-[#F0F0F0] rounded-[62px] px-12 py-4 "
            name="search"
            type="text"
            placeholder="Search for products..."
            hasPreIcon={true}
          />
        </div>
        <div className="flex items-center gap-6">
          <span className="w-6 h-6 relative flex gap-3">
            <img className="w-full h-full " src={cart} alt="Cart" />
            {cartItems > 0 && <span className="absolute w-5 h-5 font-bold flex items-center justify-center -top-2 right-2 bg-red-500 text-white rounded-full">{cartItems}</span>}
          </span>
          <span className="w-6 h-6">
            <img src={user} alt="User" />
          </span>
        </div>
      </Container>
    </header>
  );
};

export default Header;
