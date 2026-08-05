import Container from "../../common/Container";
import CustomButton from "../../common/CustomButton";
import CustomInput from "../../common/CustomInput";
import useCartStore from "../../stores/CartStore";
import { useNavigate } from "react-router-dom";
import type { CartDataItems } from "../../types/Products";

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItem, removeCartProduct, updateCartProductCount } = useCartStore((state) => state);

  const handleLimitChange = (type: string, item: CartDataItems) => {
    const { id, count } = item
    switch (type) {
      case "increment":
        updateCartProductCount(Number(id), count + 1)
        break;
      case "decrement":
        updateCartProductCount(Number(id), count - 1)
        break;
      default:
        break;
    }
  };

  const subTotal = cartItem.reduce((acc, item) => acc + (item.price * item.count), 0);
  const discount = 0; // subTotal > 0 ? (subTotal * 0.20) : 0;
  const deliveryFee = 0; // subTotal > 0 ? 15 : 0;
  const total = subTotal - discount + deliveryFee;

  if (cartItem.length === 0) {
    return (
      <div className="mb-20 mt-10">
        <Container>
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-neutral-100 rounded-[20px] bg-neutral-50/50">
            <svg
              className="w-20 h-20 text-neutral-300 mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <h2 className="text-2xl font-bold text-black mb-2">Your Cart is Empty</h2>
            <p className="text-neutral-500 text-sm max-w-sm mb-8 leading-relaxed">
              Looks like you haven't added any products to your cart yet. Discover our latest collections now.
            </p>
            <CustomButton
              type="button"
              title="Go To Shop"
              className="text-[#fff] bg-[#000] rounded-[62px] py-4 px-10 font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
              onClick={() => { navigate("/shop"); }}
            />
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="mb-20">
      <Container>
        <h2 className="text-[40px] text-black font-bold my-6">Your Cart</h2>
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Cart items start */}
          <div className="border-[#000000]/10 border-[1px] rounded-[20px] py-6 px-4 flex flex-col items-center lg:col-span-7">
            {cartItem.map((item: CartDataItems) => {
              const { id, title, price, image, count, color, size } = item || {}
              return (
                <>
                  <div key={id} className="flex justify-between items-center w-full relative">
                    <div className="flex items-center gap-4 w-full">
                      <img src={image} width="124" height="124" className="" />
                      <div className="flex flex-col w-full">
                        <h4 className="text-[20px] font-bold text-black">
                          {title}
                        </h4>
                        <p className="text-[14px] my-0.5">
                          <span className="text-[#000]">Size:</span>{" "}
                          <span className="text-[#000]/60">{size}</span>
                        </p>
                        <p className="text-[14px]">
                          <span className="text-[#000]">Color:</span>{" "}
                          <span className="text-[#000]/60">{color}</span>
                        </p>
                        <p className="text-5 font-bold text-[#000] mt-[15px]">${price}</p>
                      </div>
                      <div className="flex flex-col self-start items-end w-full">
                        <i
                          onClick={() => removeCartProduct(Number(id))}
                          className="absolute top-[10px] fa fa-trash text-[#FF0000]" aria-hidden="true" />
                        <CustomButton
                          className={`absolute bottom-0 right-0 w-[170px] bg-[#F0F0F0] text-[#000] px-6 rounded-[62px] h-[46px] flex items-center justify-between`}
                          type="button"
                          title={
                            <div className="flex items-center justify-between w-full">
                              <span
                                className="text-black text-[40px] flex"
                                onClick={() => {
                                  count > 1 &&
                                    handleLimitChange("decrement", item)
                                }}
                              >
                                -
                              </span>
                              <span className="text-4">{count}</span>
                              <span
                                className="text-black text-[40px]"
                                onClick={() => handleLimitChange("increment", item)}
                              >
                                +
                              </span>
                            </div>
                          }
                        />
                      </div>
                    </div>

                  </div>
                  <div className="h-[1px] my-6 w-full bg-[#E5E4E7]"></div>
                </>
              )
            })

            }
          </div>

          {/* Cart items end */}


          {/* Order summary start */}
          <div className="border-[#000000]/10 border-[1px] rounded-[20px] py-6 px-4 lg:col-span-5">
            <h3 className="text-[24px] font-bold text-black">Order Summary</h3>
            <div className="flex flex-col gap-5 mt-6">
              <p className="flex justify-between items-center">
                <span>Subtotal</span>
                <span>${subTotal.toFixed(2)}</span>
              </p>
              <p className="flex justify-between items-center">
                <span>Discount (-20%)</span>
                <span className="text-red-500">-${discount.toFixed(2)}</span>
              </p>
              <p className="flex justify-between items-center">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </p>
            </div>
            <div className="h-[1px] my-6 w-full bg-[#E5E4E7]"></div>
            <div className="">
              <p className="flex justify-between items-center">
                <span>Total</span>
                <span className="font-bold">${total.toFixed(2)}</span>
              </p>
            </div>
            <div className="flex gap-3 w-full my-6 items-center justify-center">
              <CustomInput
                placeholder="Add promo code"
                name="coupon_code"
                type="text"
                className="h-[48px] border-[#000000]/10 border-[1px] rounded-[62px] py-3 px-4 min-w-[326px] w-full"
              />
              <CustomButton
                type="button"
                title="Apply"
                className="text-[#fff] bg-[#000] rounded-[62px] py-3 px-4 min-w-[119px] min-h-[48px] w-full h-full"
              />
            </div>
            <CustomButton
              type="button"
              title="Go To Checkout"
              className="text-[#fff] bg-[#000] rounded-[62px] py-3 px-4 min-h-[48px] w-full"
              onClick={() => { navigate("/checkout") }}
            />
          </div>
          {/* Order summary end */}
        </div>
      </Container >
    </div >
  );
};

export default CartPage;
