import Container from "../../common/Container";
import CustomButton from "../../common/CustomButton";
import CustomInput from "../../common/CustomInput";
import useCartStore from "../../stores/CartStore";

const CheckoutPage = () => {
  const { cartItem } = useCartStore((state) => state);

  const subTotal = cartItem.reduce((acc, item) => acc + (item.price * item.count), 0);
  const discount = 0; // subTotal > 0 ? (subTotal * 0.20) : 0;
  const deliveryFee = 0; // subTotal > 0 ? 15 : 0;
  const total = subTotal - discount + deliveryFee;

  return (
    <div className="mb-20">
      <Container>
        <h2 className="text-[40px] text-black font-bold my-6">Checkout</h2>
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Billing Form start */}
          <div className="border-[#000000]/10 border-[1px] rounded-[20px] py-6 px-4 lg:col-span-7">
            <h3 className="text-[24px] font-bold text-black mb-6">Billing Details</h3>
            <form className="flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <CustomInput
                    placeholder="Enter your first name"
                    name="firstName"
                    type="text"
                    className="h-[48px] border-[#000000]/10 border-[1px] rounded-[10px] py-3 px-4 w-full"
                  />
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <CustomInput
                    placeholder="Enter your last name"
                    name="lastName"
                    type="text"
                    className="h-[48px] border-[#000000]/10 border-[1px] rounded-[10px] py-3 px-4 w-full"
                  />
                </div>
              </div>
              
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <CustomInput
                  placeholder="Enter your email"
                  name="email"
                  type="email"
                  className="h-[48px] border-[#000000]/10 border-[1px] rounded-[10px] py-3 px-4 w-full"
                />
              </div>

              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <CustomInput
                  placeholder="Enter your address"
                  name="address"
                  type="text"
                  className="h-[48px] border-[#000000]/10 border-[1px] rounded-[10px] py-3 px-4 w-full"
                />
              </div>

              <div className="flex gap-4">
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <CustomInput
                    placeholder="City"
                    name="city"
                    type="text"
                    className="h-[48px] border-[#000000]/10 border-[1px] rounded-[10px] py-3 px-4 w-full"
                  />
                </div>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                  <CustomInput
                    placeholder="Zip Code"
                    name="zipCode"
                    type="text"
                    className="h-[48px] border-[#000000]/10 border-[1px] rounded-[10px] py-3 px-4 w-full"
                  />
                </div>
              </div>
            </form>
          </div>
          {/* Billing Form end */}

          {/* Order summary start */}
          <div className="border-[#000000]/10 border-[1px] rounded-[20px] py-6 px-4 lg:col-span-5 h-fit">
            <h3 className="text-[24px] font-bold text-black">Your Order</h3>
            
            <div className="flex flex-col gap-4 mt-6 max-h-[300px] overflow-y-auto pr-2">
              {cartItem.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.title} className="w-12 h-12 rounded bg-gray-100 object-contain" />
                    <div>
                      <p className="font-medium text-sm text-black">{item.title}</p>
                      <p className="text-xs text-gray-500">Qty: {item.count}</p>
                    </div>
                  </div>
                  <span className="font-medium text-sm">${(item.price * item.count).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="h-[1px] my-6 w-full bg-[#E5E4E7]"></div>

            <div className="flex flex-col gap-5">
              <p className="flex justify-between items-center">
                <span>Subtotal</span>
                <span>${subTotal.toFixed(2)}</span>
              </p>
              <p className="flex justify-between items-center">
                <span>Discount</span>
                <span className="text-red-500">-${discount.toFixed(2)}</span>
              </p>
              <p className="flex justify-between items-center">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </p>
            </div>
            
            <div className="h-[1px] my-6 w-full bg-[#E5E4E7]"></div>
            
            <div className="mb-6">
              <p className="flex justify-between items-center text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold">${total.toFixed(2)}</span>
              </p>
            </div>
            
            <CustomButton
              type="button"
              title="Place Order"
              className="text-[#fff] bg-[#000] rounded-[62px] py-3 px-4 min-h-[48px] w-full"
              onClick={() => alert("Order Placed Successfully!")}
            />
          </div>
          {/* Order summary end */}
        </div>
      </Container>
    </div>
  );
};

export default CheckoutPage;
