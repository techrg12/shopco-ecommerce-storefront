import { Link } from "react-router-dom";
import CustomInput from "../common/CustomInput";
import Container from "../common/Container";
import cart from "../assets/images/carticon.svg";
import user from "../assets/images/usericon.svg";
import useCartStore from "../stores/CartStore";
import { useRef, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import type { Product, ProductSearch } from "../types/Products";

const Header = () => {
  const { data } = useProducts();
  const timerRef = useRef<number | undefined>(undefined);
  const cartItems = useCartStore((state) => state.cartItem);
  const [searchQuery, setSearchQuery] = useState<Product[]>([]);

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
      const searchProducts = data.filter((items: ProductSearch) => {
        return items.title.toLowerCase().includes(value.toLowerCase());
      });
      setSearchQuery(searchProducts);
    }, 500);
  };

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
        <nav className="hidden  md:flex">
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            <li className="group relative whitespace-nowrap flex gap-2 items-center ">
              <Link className="text-[16px] text-black" to="/shop">
                Shop{" "}
              </Link>
              <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
              <div className="hidden group-hover:flex  absolute left-0 top-full pt-4">
                <ul className="flex flex-col gap-4 bg-white border-[1px] border-[#000000]/10 min-w-[150px] py-[20px] px-[15px] rounded-[10px]">
                  <li
                    className="relative group/submenu"
                  ><Link className="text-black hover:opacity-70 flex justify-between items-center pl-4" to="/shop?category=mens">Men's Clothing
                      <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                      </svg>
                    </Link>
                    <div className="hidden group-hover/submenu:block absolute left-full top-0 pl-4">
                      <ul className="flex flex-col gap-4 bg-white border-[1px] border-[#000000]/10 min-w-[150px] py-[20px] px-[15px] rounded-[10px] shadow-lg">
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=mens-shirts">Shirts</Link></li>
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=mens-pants">Pants</Link></li>
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=mens-shoes">Shoes</Link></li>
                      </ul>
                    </div>
                  </li>

                  <li
                    className="relative group/submenu"
                  ><Link className="text-black hover:opacity-70 flex justify-between items-center pl-4" to="/shop?category=womens">Women's Clothing
                      <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                      </svg>
                    </Link>
                    <div className="hidden group-hover/submenu:block absolute left-full top-0 pl-4">
                      <ul className="flex flex-col gap-4 bg-white border-[1px] border-[#000000]/10 min-w-[150px] py-[20px] px-[15px] rounded-[10px] shadow-lg">
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=womens-shirts">Shirts</Link></li>
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=womens-pants">Pants</Link></li>
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=womens-shoes">Shoes</Link></li>
                      </ul>
                    </div>
                  </li>
                  <li
                    className="relative group/submenu"
                  ><Link className="text-black hover:opacity-70 flex justify-between items-center pl-4" to="/shop?category=kids">Kids
                      <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                      </svg>
                    </Link>
                    <div className="hidden group-hover/submenu:block absolute left-full top-0 pl-4">
                      <ul className="flex flex-col gap-4 bg-white border-[1px] border-[#000000]/10 min-w-[150px] py-[20px] px-[15px] rounded-[10px] shadow-lg">
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=kids-shirts">Shirts</Link></li>
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=kids-pants">Pants</Link></li>
                        <li><Link className="text-black hover:opacity-70" to="/shop?category=kids-shoes">Shoes</Link></li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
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

        <div className="w-full ml-auto relative">
          <CustomInput
            className="h-12 w-full bg-[#F0F0F0] rounded-[62px] px-12 py-4 "
            name="search"
            type="text"
            placeholder="Search for products..."
            hasPreIcon={true}
            onChange={(e) => onHandleSearch(e.target.value)}
          />
          {searchQuery.length > 0 && <div className="absolute left-0 top-12 border-1 rounded-[10px] w-full bg-white p-2">
            {
              searchQuery.map((items: ProductSearch) => {
                return (
                  <h3 key={items.id}>{items.title}</h3>
                )
              })
            }
          </div>}
        </div>
        <div className="flex items-center gap-6">
          <Link to="/cart" className="w-6 h-6 relative flex gap-3 hover:opacity-85">
            <img className="w-full h-full " src={cart} alt="Cart" />
            {cartItems.length > 0 && <span className="absolute w-5 h-5 font-bold flex items-center justify-center -top-2 right-2 bg-red-500 text-white rounded-full">{cartItems.length}</span>}
          </Link>

          <div className="group w-6 h-6 cursor-pointer relative">
            <img src={user} alt="User" className="" />
            {/* Wrapper with padding creates an invisible 'bridge' so hover doesn't break */}
            <div className="hidden group-hover:block absolute right-0 top-full pt-2">
              <ul className="flex flex-col gap-4 bg-white border-[1px] border-[#000000]/10 min-w-[130px] py-[20px] px-[15px] rounded-[10px]">
                <li><Link to="/login" className="hover:opacity-70">Sign In</Link></li>
                <li><Link to="/register" className="hover:opacity-70">Register</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
