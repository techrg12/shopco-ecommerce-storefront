import { ArrowLeft, Hammer } from "lucide-react";
import Container from "../../common/Container";
import CustomButton from "../../common/CustomButton";
import { useNavigate } from "react-router-dom";

const ComingSoon = () => {
  const navigate = useNavigate();

  return (
    <Container className="pt-8">
      <div className="relative flex flex-col items-center overflow-hidden rounded-5xl bg-mist px-6 py-24 text-center md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/2 size-80 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
        <span className="chip relative mb-6">
          <Hammer className="size-3.5" />
          Under development
        </span>
        <h1 className="display-title relative text-5xl md:text-7xl">Coming soon</h1>
        <p className="relative mt-5 mb-10 max-w-md text-[15px] leading-relaxed text-muted">
          We are working hard to bring you this page. Please stay tuned as we finalize the remaining sections of our store!
        </p>
        <CustomButton
          type="button"
          title={<><ArrowLeft className="size-4" /> Go back home</>}
          className="btn btn-primary btn-lg relative"
          onClick={() => { navigate("/"); }}
        />
      </div>
    </Container>
  );
};

export default ComingSoon;
