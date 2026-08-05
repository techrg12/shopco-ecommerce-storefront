import { Link } from "react-router-dom";
import Container from "../../common/Container";

const PageNotFound = () => {
  return (
    <div>
      <div className="p-24 flex justify-center items-center">
        <Container >
          <div className="max-w-[500px] mx-auto text-center flex flex-col justify-center">
            <h1 className="text-[120px] font-bold">
              404
            </h1>
            <h2 className="text-2xl font-bold uppercase mt-4 mb-2">
              Page Not Found
            </h2>
            <p className="text-black/60 text-base mb-8">
              Sorry, the page you are looking for doesn't exist or has been moved.
            </p>
            <Link
              to="/"
              className="bg-black text-white px-8 py-4 rounded-[62px] font-medium hover:bg-black/80 transition-all"
            >
              Back to Home
            </Link>
          </div>

        </Container>
      </div>
    </div>
  );
};

export default PageNotFound