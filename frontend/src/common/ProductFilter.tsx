import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import filter from "../assets/images/filter.png"
import { useState } from 'react';
import ColorList from './ColorList';
import SizeList from './SizeList';
import { Link } from 'react-router-dom';

const colorsList = [
  {
    value: "#00C12B",
    name: "#00C12B"
  },
  {
    value: "#F50606",
    name: "#F50606"
  },
  {
    value: "#F5DD06",
    name: "#F5DD06"
  },
  {
    value: "#C90B0B",
    name: "#C90B0B"
  },
  {
    value: "#B9B4B4",
    name: "#B9B4B4"
  },
  {
    value: "#000000",
    name: "#000000"
  },
  {
    value: "#994500",
    name: "#994500"
  },
  {
    value: "#014533",
    name: "#014533"
  },
  {
    value: "#727478",
    name: "#727478"
  },
  {
    value: "#F5F5F5",
    name: "#F5F5F5"
  }
]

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
    value: "x-large",
  },
  {
    title: "XX-Large",
    value: "xx-large",
  },
  {
    title: "3X-Large",
    value: "3xlarge",
  },
  {
    title: "4X-Large",
    value: "4xlarge",
  },
]

const ProductFilter = () => {

  const [sliderValue, setSliderValue] = useState<number[]>([0, 500])
  const [selectColor, setSelectColor] = useState<string>("brown");
  const [selectSize, setSelectSize] = useState<string>("small");

  const handleSliderChange = (value: number | number[]) => {
    if (Array.isArray(value)) {
      setSliderValue(value);
    }
  }

  const handleColorCHange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectColor(e.target.value)
  }

  const handleSizeChange = (size: string) => {
    setSelectSize(size);
  }

  return (
    <>
      <div className="lg:col-span-1 border-[1px] border-[#000]/10 px-5 py-6 rounded-5 h-fit">
        <div className="flex items-center justify-between">
          <h3 className="text-[20px] font-bold text-black">Filter</h3>
          <img src={filter} alt="" />
        </div>
        <div className="">
          <div className="border-b-[1px] border-t-[1px] border-[#000]/10 py-6 my-6">
            <ul className='flex flex-col gap-5.5'>
              <li>
                <Link to="/shop?category=tshirts" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                  <span>T-Shirts</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </Link>
              </li>
              <li>
                <Link to="/shop?category=shorts" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                  <span>Shorts</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </Link>
              </li>
              <li>
                <Link to="/shop?category=shirts" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                  <span>Shirts</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </Link>
              </li>
              <li>
                <Link to="/shop?category=hoodies" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                  <span>Hoodies</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </Link>
              </li>
              <li>
                <Link to="/shop?category=jeans" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                  <span>Jeans</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </Link>
              </li>
            </ul>
          </div>
          <div className="pb-6 border-b-[1px] border-[#000]/10">
            <h3 className="text-5 font-bold text-black">Price</h3>
            <div className="mt-7">
              <Slider
                range
                min={0}
                max={500}
                value={sliderValue}
                trackStyle={[{ backgroundColor: 'black', height: "6px" }]}
                handleStyle={[
                  {
                    backgroundColor: 'black',
                    borderColor: 'black',
                    opacity: 1,
                    width: '20px',    // Handle ki width set kari
                    height: '20px',   // Handle ki height set kari
                    marginTop: '-8px' // Circle ko vertical center mein alignment ke liye (adjust if needed)
                  },
                  {
                    backgroundColor: 'black',
                    borderColor: 'black',
                    opacity: 1,
                    width: '20px',
                    height: '20px',
                    marginTop: '-8px'
                  }
                ]}
                railStyle={{ backgroundColor: '#F0F0F0', height: "6px" }}
                onChange={handleSliderChange}
              />
              <div className="flex justify-between items-center mt-4 text-sm font-semibold text-black">
                <span>${sliderValue[0]}</span>
                <span>${sliderValue[1]}</span>
              </div>
            </div>
          </div>
          <div className="py-6 border-b-[1px] border-[#000]/10">
            <h3 className="text-5 font-bold text-black">Colors</h3>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-5">
              {colorsList.map((items) => {
                return (
                  <ColorList
                    items={items}
                    selectColor={selectColor}
                    handleColorChange={handleColorCHange}
                  />
                )
              })}
            </div>
          </div>

          <div className="py-6 border-b-[1px] border-[#000]/10">
            <h3 className="text-5 font-bold text-black">Sizes</h3>
            <div className="grid grid-cols-2 gap-3 mt-5">
              {sizeList.map((items) => {
                return (
                  <SizeList
                    items={items}
                    selectSize={selectSize}
                    handleSizeChange={handleSizeChange}
                  />
                )
              })}
            </div>
          </div>

          <div className="pt-6">
            <h3 className="text-5 font-bold text-black">Dress Style</h3>
            <div className="mt-5">
              <ul className='flex flex-col gap-5.5'>
                <li>
                  <Link to="/shop?style=casual" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                    <span>Casual</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                  </Link>
                </li>
                <li>
                  <Link to="/shop?style=formal" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                    <span>Formal</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                  </Link>
                </li>
                <li>
                  <Link to="/shop?style=party" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                    <span>Party</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                  </Link>
                </li>
                <li>
                  <Link to="/shop?style=gym" className="text-[14px] text-[#000]/60 flex items-center justify-between hover:text-black transition-colors">
                    <span>Gym</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <button className="w-full mt-6 bg-black text-white py-3.5 rounded-full text-sm font-semibold hover:bg-black/90 transition-colors uppercase tracking-wider">
            Apply Filter
          </button>
        </div>
      </div >
    </>
  )
}

export default ProductFilter