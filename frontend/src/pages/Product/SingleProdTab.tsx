import { motion } from "framer-motion";
import { MessageSquareText, CircleHelp } from "lucide-react";
import CustomButton from "../../common/CustomButton";
import { useState } from "react";

const tabs = [
  { id: "details", label: "Product Details" },
  { id: "reviews", label: "Rating & Reviews" },
  { id: "faqs", label: "FAQs" },
];

const EmptyTabState = ({ icon: Icon, title, text }: { icon: typeof CircleHelp, title: string, text: string }) => (
  <div className="flex flex-col items-center rounded-3xl bg-mist px-6 py-14 text-center">
    <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white">
      <Icon className="size-5" />
    </span>
    <p className="font-semibold">{title}</p>
    <p className="mt-1 text-sm text-muted">{text}</p>
  </div>
);

const SingleProdTab = () => {
  const [activeTab, setActiveTab] = useState<string>("details");

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="w-full">
      <div className="no-scrollbar mb-8 flex overflow-x-auto border-b border-line" role="tablist">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <div key={tab.id} className="relative flex-1">
              <CustomButton
                type="button"
                title={tab.label}
                ariaLabel={tab.label}
                className={`w-full px-4 pb-4 text-sm font-medium whitespace-nowrap transition-colors md:text-base ${isActive ? "text-ink" : "text-muted hover:text-ink"}`}
                onClick={() => {
                  handleTabChange(tab.id);
                }}
              />
              {isActive && (
                <motion.span
                  layoutId="product-tab-indicator"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="w-full">
        {activeTab === "details" && (
          <div className="max-w-3xl text-[15px] leading-relaxed text-muted">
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
          <EmptyTabState icon={MessageSquareText} title="No reviews yet" text="Be the first to share your thoughts on this product." />}
        {activeTab === "faqs" &&
          <EmptyTabState icon={CircleHelp} title="No FAQs yet" text="Questions about this product will appear here." />}
      </div>
    </div>
  );
};

export default SingleProdTab;
