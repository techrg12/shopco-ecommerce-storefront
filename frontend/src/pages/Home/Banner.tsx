import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import mainbanner from "../../assets/images/mainbanner.png";
import bannerModal from "../../assets/images/bannerModal.png";
import Container from "../../common/Container";
import CustomButton from "../../common/CustomButton";
import { Link, useNavigate } from "react-router-dom";

const stats = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

const Banner = () => {
  const navigate = useNavigate();
  return (
    <Container className="pt-4 md:pt-6">
      <section className="light-scope relative overflow-hidden rounded-4xl bg-[#F2F0F1] lg:min-h-[620px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] [mask-image:linear-gradient(to_right,transparent,black_22%)] lg:block">
          <img
            src={mainbanner}
            alt=""
            className="size-full object-cover object-[86%_100%]"
          />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-6 pt-10 pb-8 sm:px-10 lg:min-h-[620px] lg:max-w-[48%] lg:px-14 lg:py-16 xl:max-w-[600px]">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip mb-6 w-fit border-black/5 bg-white/70 backdrop-blur"
          >
            <Sparkles className="size-3.5 text-accent" />
            New season collection is live
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="display-title text-[44px] leading-[0.95] sm:text-6xl lg:text-[64px] xl:text-[72px]"
          >
            Find clothes that match your style
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/60 lg:text-base"
          >
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <CustomButton
              className="btn btn-primary btn-lg group"
              title={<>Shop Now <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></>}
              type="button"
              onClick={() => { navigate("/shop"); }}
            />
            <Link to="/newarrivals" className="btn btn-lg border border-black/10 bg-white/60 backdrop-blur hover:bg-white">
              New Arrivals
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-black/10 pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-extrabold tracking-tight tabular-nums lg:text-[30px] xl:text-[38px]">{stat.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-ink/60 lg:text-sm">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <img src={bannerModal} alt="" aria-hidden="true" className="mx-auto block w-full max-w-md lg:hidden" />
      </section>
    </Container>
  );
};

export default Banner;
