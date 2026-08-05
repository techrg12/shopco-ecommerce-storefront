import Container from "../../common/Container";
import CustomButton from "../../common/CustomButton";
import { useNavigate } from "react-router-dom";

const ComingSoon = () => {
  const navigate = useNavigate();

  return (
    <div className="py-20 my-10 flex items-center justify-center">
      <Container>
        <div className="flex flex-col items-center justify-center text-center p-8 md:p-16 border border-neutral-100 rounded-[20px] bg-neutral-50/50 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 bg-neutral-200/50 px-4 py-2 rounded-full mb-6">
            Under Development
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4 uppercase tracking-tight">
            Coming Soon
          </h1>
          <p className="text-neutral-500 text-sm md:text-base max-w-md mb-8 leading-relaxed">
            We are working hard to bring you this page. Please stay tuned as we finalize the remaining sections of our store!
          </p>
          <CustomButton
            type="button"
            title="Go Back Home"
            className="text-white bg-black rounded-[62px] py-4 px-10 font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
            onClick={() => { navigate("/"); }}
          />
        </div>
      </Container>
    </div>
  );
};

export default ComingSoon;
