import CustomButton from "../../common/CustomButton";
import { useState } from "react";

const SingleProdTab = () => {
  const [activeTab, setActiveTab] = useState<string>("details");

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <>
      <div className="w-full mb-[78px]">
        <div className="grid grid-cols-3 w-full text-center border-b-[1px] border-[#000]/10 mb-8">
          <CustomButton
            type="button"
            title="Product Details"
            className={`${activeTab === "details" ? "border-b-[2px]" : ""} pb-6 bg-none text-[20px] text-[#000000]/60 leading-[22px] w-full`}
            onClick={() => {
              handleTabChange("details");
            }}
          />
          <CustomButton
            type="button"
            title="Rating & Reviews"
            className={`${activeTab === "reviews" ? "border-b-[2px]" : ""} pb-6 bg-none text-[20px] text-[#000000]/60 leading-[22px] w-full`}
            onClick={() => {
              handleTabChange("reviews");
            }}
          />
          <CustomButton
            type="button"
            title="FAQs"
            className={`${activeTab === "faqs" ? "border-b-[2px]" : ""} pb-6 bg-none text-[20px] text-[#000000]/60 leading-[22px] w-full`}
            onClick={() => {
              handleTabChange("faqs");
            }}
          />
        </div>
        <div className="w-full grid">
          {activeTab === "details" && (
            <div className="text-4 text-[#000]/60">
              <p>
                Lorem ipsum (/ˌlɔː.rəm ˈɪp.səm/ LOR-əm IP-səm) is a dummy or
                placeholder text commonly used in graphic design, publishing, and
                web development. It is typically a corrupted version of De finibus
                bonorum et malorum, a 1st-century BC text by the Roman statesman
                and philosopher Cicero, with words altered, added, and removed to
                make it nonsensical and improper Latin.[not in body] The first two
                words are the truncation of dolorem ipsum ("pain itself"). Lorem
                ipsum's purpose is to permit a page layout to be designed,
                independently of the copy that will subsequently populate it, or
                to demonstrate various fonts of a typeface without meaningful text
                that could be distracting.
              </p>
            </div>
          )}
          {activeTab === "reviews" &&
            <div className="w-full">
              <p>No data found</p>
            </div>}
          {activeTab === "faqs" && <div className=""></div>}
        </div>
      </div>
    </>
  );
};

export default SingleProdTab;
