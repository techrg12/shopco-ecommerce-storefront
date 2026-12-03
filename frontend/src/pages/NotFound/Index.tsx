import { ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../../common/Container";

const PageNotFound = () => {
  return (
    <Container className="pt-8">
      <div className="flex flex-col items-center rounded-5xl bg-mist px-6 py-24 text-center md:py-32">
        <p className="display-title bg-gradient-to-b from-ink to-ink/20 bg-clip-text text-[120px] leading-none text-transparent md:text-[180px]">
          404
        </p>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-3 mb-10 max-w-sm text-[15px] text-muted">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary btn-lg">
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
          <Link to="/shop" className="btn btn-outline btn-lg">
            <Search className="size-4" />
            Browse the shop
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default PageNotFound
