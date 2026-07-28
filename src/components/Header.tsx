import { Link } from "react-router-dom";
import CustomInput from "../common/CustomInput";
import Container from "../common/Container";
import cart from "../assets/images/carticon.svg";
import user from "../assets/images/usericon.svg";

const Header = () => {
<<<<<<< Updated upstream
=======
  const { data } = useProducts();

  const timerRef = useRef<number | undefined>(undefined);
  const cartItems = useCartStore((state) => state.cart);
  const [searchQuery, setSearchQuery] = useState<[]>([]);

  const onHandleSearch = (value: string) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      if (!value.trim()) {
        setSearchQuery([]);
        return;
      }

      if (!data) return;
      const searchProducts = data.filter((items: productSearch) => {
        return items.title.toLowerCase().includes(value.toLowerCase());
      });
      setSearchQuery(searchProducts);
    }, 500);
  };

>>>>>>> Stashed changes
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
              <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </li>
            <li className="whitespace-nowrap">
              <Link className="text-[16px] text-black hover:opacity-75 transition-opacity" to="/shop?onsale=true">
                {" "}
                On Sale{" "}
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link className="text-[16px] text-black hover:opacity-75 transition-opacity" to="/newarrivals">
                {" "}
                New Arrivals{" "}
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link className="text-[16px] text-black hover:opacity-75 transition-opacity" to="/brands">
                {" "}
                Brands{" "}
              </Link>
            </li>
            <li className="whitespace-nowrap">
              <Link className="text-[16px] text-black hover:opacity-75 transition-opacity" to="/contact">
                {" "}
                Contact Us{" "}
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
<<<<<<< Updated upstream
        <div className="flex items-center gap-3.5">
          <span className="w-6 h-6">
            <img src={cart} alt="Cart" />
          </span>
          <span className="w-6 h-6">
=======
        <div className="flex items-center gap-6">
          {/* Auth Navigation Links */}
          <div className="hidden md:flex items-center gap-4 text-[14px] font-medium text-black whitespace-nowrap">
            <Link to="/login" className="hover:opacity-70 transition-opacity">Sign In</Link>
            <span className="text-neutral-300">/</span>
            <Link to="/register" className="hover:opacity-70 transition-opacity">Register</Link>
          </div>

          <Link to="/cart" className="w-6 h-6 relative flex gap-3 hover:opacity-85 transition-opacity">
            <img className="w-full h-full " src={cart} alt="Cart" />
            {cartItems > 0 && <span className="absolute w-5 h-5 font-bold flex items-center justify-center -top-2 right-2 bg-red-500 text-white rounded-full">{cartItems}</span>}
          </Link>

          <Link to="/login" className="w-6 h-6 hover:opacity-85 transition-opacity">
>>>>>>> Stashed changes
            <img src={user} alt="User" />
          </Link>
        </div>
      </Container>
    </header>
  );
};

export default Header;
