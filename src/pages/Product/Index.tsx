import produc1 from "../../assets/images/product1.png";
import produc2 from "../../assets/images/product2.png";
import produc3 from "../../assets/images/product3.png";
import parentprod from "../../assets/images/parentprod.png";
import Container from "../../common/Container";
import StarRating from "../../common/StarRatings";
import { useEffect, useMemo, useState } from "react";
import CustomButton from "../../common/CustomButton";
import SingleProdTab from "./SingleProdTab";
import ColorList from "../../common/ColorList";
import SizeList from "../../common/SizeList";
import { useProducts } from "../../hooks/useProducts";
import ProductCard from "../../common/ProductCard";
import useCartStore from "../../stores/CartStore";
import { useNavigate, useParams } from "react-router-dom";

const colorsList = [
  {
    value: "brown",
    name: "brown",
  },
  {
    value: "red",
    name: "red",
  },
  {
    value: "green",
    name: "green",
  },
];

const sizeList = [
  {
    title: "Small",
    value: "small",
  },
  {
    title: "Medium",
    value: "medium",
  },
  {
    title: "Large",
    value: "large",
  },
  {
    title: "X-Large",
    value: "X-large",
  },
];

interface SingleProductData {
  id: number,
  title: string,
  price: number,
  category: string,
  image: string,
  rating: number,
  short_description: string
}

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartProduct, cartItem } = useCartStore(
    (state) => state,
  );

  const { data, isLoading } = useProducts();
  const [selectColor, setSelectColor] = useState<string>("brown");
  const [selectSize, setSelectSize] = useState<string>("small");
  const [selectedLimit, setSelectedLimit] = useState<number>(1);
  const [productImage, setProductImage] = useState<string>(parentprod);
  const [singleProduct, setSingleProduct] = useState<SingleProductData | null>(null);

  const { title, image, price, rating, short_description } = singleProduct || {};

  const getSingleProduct = () => {
    const findProduct = data?.find((items) => Number(items.id) === Number(id));
    setSingleProduct(findProduct)
  }

  useEffect(() => {
    getSingleProduct();
  }, [id])

  const handleColorCHange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectColor(e.target.value);
  };

  const handleSizeChange = (size: string) => {
    setSelectSize(size.toLowerCase());
  };

  const handleImageChange = (imageSrc: string) => {
    id
    setProductImage(imageSrc);
  };

  const handleLimitChange = (type: string) => {
    switch (type) {
      case "increment":
        setSelectedLimit((prev) => prev + 1);
        break;
      case "decrement":
        setSelectedLimit((prev) => prev - 1);
        break;
      default:
        break;
    }
  };

  const addToCartProducts = () => {

    cartProduct({
      id: Number(id),
      title: title,
      price: price,
      image: productImage,
      count: selectedLimit,
      color: selectColor,
      size: selectSize,
    })
    addToCart(selectedLimit);
  }

  const randomProducts = useMemo(() => {
    if (!data) return [];
    return [...data].sort(() => Math.random() - 0.5).slice(0, 4);
  }, [data]);

  const redirectToCart = () => {
    navigate("/cart");
  }

  const checkProductInCart = () => {
    return cartItem.some((items) => items.id === Number(id))
  }

  return (
    <>
      <Container>
        <div className="">
          {/* Top section start */}
          <div className="mt-9 flex gap-10">
            <div className="flex gap-[14px]">
              <div className="flex flex-col justify-between ">
                <img
                  src={produc3}
                  alt=""
                  className="max-w-[152px] h-[168px]"
                  onClick={() => handleImageChange(parentprod)}
                />
                <img
                  src={produc1}
                  alt=""
                  className="max-w-[152px] h-[168px]"
                  onClick={() => handleImageChange(produc1)}
                />
                <img
                  src={produc2}
                  alt=""
                  className="max-w-[152px] h-[168px]"
                  onClick={() => handleImageChange(produc2)}
                />
              </div>
              <div className="flex-1 h-full object-cover w-[444px] rounded-[20px]">
                <img
                  src={image}
                  alt=""
                  className="h-full max-w-[444px]"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex flex-col mb-6">
                <h2 className="text-[40px] font-bold text-black uppercase mb-4">
                  {title}
                </h2>
                <StarRating rating={rating} maxstars={5} />
                <p className="flex items-center gap-3 mt-[14px]">
                  <span className="text-[32px] font-bold text-black">{price}</span>
                  <span className="text-[32px] line-through font-bold text-black/30">
                    $300
                  </span>
                  <span className="text-[#FF3333] text-4 bg-[#FF3333]/10 px-2 py-2 rounded-[62px]">
                    -40%
                  </span>
                </p>
                <p className="mt-5 text-4 text-[#000000]/60">
                  {short_description}
                </p>
              </div>

              {/* choose color section */}

              <div className="pt-[24px] pb-[16px] border-b-[1px] border-t-[1px] border-[#000]/10">
                <p className="text-4 text-[#000000]/60 mb-4">Select Color:</p>
                <span className="flex gap-4">
                  {colorsList.map((items) => {
                    return (
                      <ColorList
                        items={items}
                        selectColor={selectColor}
                        handleColorChange={handleColorCHange}
                      />
                    );
                  })}
                </span>
              </div>

              {/* choose size section */}

              <div className="pt-6 pb-4 border-b-[1px] border-[#000]/10">
                <p className="text-4 text-[#000000]/60 mb-4">Choose Size:</p>
                <span className="flex gap-4">
                  {sizeList.map((items) => {
                    return (
                      <SizeList
                        items={items}
                        selectSize={selectSize}
                        handleSizeChange={handleSizeChange}
                      />
                    );
                  })}
                </span>
              </div>

              {/* Add to cart button section */}

              <div className="pt-[24px] border-[#000]/10">
                <span className="flex gap-5">
                  <CustomButton
                    className={`w-[170px] bg-[#F0F0F0] text-[#000] px-6 rounded-[62px] h-[46px] flex items-center justify-between`}
                    type="button"
                    title={
                      <div className="flex items-center justify-between w-full">
                        <span
                          className="text-black text-[40px] flex"
                          onClick={() => {
                            selectedLimit > 1 &&
                              handleLimitChange("decrement")
                          }
                          }
                        >
                          -
                        </span>
                        <span className="text-4">{selectedLimit}</span>
                        <span
                          className="text-black text-[40px]"
                          onClick={() => handleLimitChange("increment")}
                        >
                          +
                        </span>
                      </div>
                    }
                  />
                  {
                    !checkProductInCart() ?
                      <CustomButton
                        className={`px-6 bg-[#000] rounded-[62px] h-[46px] w-100 text-[#fff] flex items-center justify-center`}
                        type="button"
                        title="Add to Cart"
                        onClick={() => addToCartProducts()}
                      />
                      :
                      <CustomButton
                        className={`px-6 bg-[#000] rounded-[62px] h-[46px] w-100 text-[#fff] flex items-center justify-center`}
                        type="button"
                        title="Go to Cart"
                        onClick={() => redirectToCart()}
                      />
                  }
                </span>
              </div>
            </div>
          </div>
          {/* Top section end */}

          {/* bottom tabs section start */}
          <div className="mt-[80px]">
            <div className="flex gap-[24px]">
              <SingleProdTab />
            </div>
          </div>
          {/* bottom tabs section end */}

          {/* Related Products section start */}

          <div className="mb-[78px]">
            <h2 className="text-[40px] font-bold text-black uppercase mb-[54px] text-center">
              You might also like
            </h2>
            {isLoading ? (
              "Loading..."
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {randomProducts?.map((item) => (
                  <ProductCard items={item} key={item.id} />
                ))}
              </div>
            )}
          </div>

          {/* Related Products section end */}
        </div>
      </Container>
    </>
  );
};

export default SingleProduct;
