import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import authBanner from "../../assets/images/auth_banner.png";
import type { AuthBannerProps } from "../../types/Common";

const bannerCopy = {
    login: {
        title: "Elevate your everyday style",
        text: "Explore our curated collections of streetwear, casual clothing, and accessories designed to express your unique personality.",
    },
    forgotPassword: {
        title: "Secure your account",
        text: "Don't worry, it happens! Reset your password quickly and get back to enjoying your favorite styles.",
    },
    createAccount: {
        title: "Join the SHOP.CO community",
        text: "Sign up today to receive early access to new arrivals, member-only discounts, and a personalized shopping experience tailored to your style.",
    },
};

const AuthBanner = ({ usePage }: AuthBannerProps) => {
    const copy = bannerCopy[usePage as keyof typeof bannerCopy] ?? bannerCopy.createAccount;

    return (
        <div className="light-scope relative flex h-full flex-col justify-between overflow-hidden rounded-4xl bg-ink p-10 text-snow">
            <img
                src={authBanner}
                alt=""
                className="absolute inset-0 size-full object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

            <Link to="/" className="relative font-display text-3xl font-extrabold tracking-[-0.04em] transition-opacity hover:opacity-80">
                SHOP.CO
            </Link>

            <div className="relative">
                <h2 className="font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] xl:text-5xl">
                    {copy.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-snow/70">
                    {copy.text}
                </p>
                <div className="mt-8 flex items-center gap-4 rounded-2xl border border-snow/15 bg-snow/10 p-4 backdrop-blur-md">
                    <div className="flex -space-x-2">
                        {["S", "J", "L"].map((initial) => (
                            <span key={initial} className="flex size-9 items-center justify-center rounded-full bg-white text-sm font-semibold text-ink ring-2 ring-ink">
                                {initial}
                            </span>
                        ))}
                    </div>
                    <div className="text-sm">
                        <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Star key={index} className="size-3.5 fill-amber-400 text-amber-400" strokeWidth={0} />
                            ))}
                        </div>
                        <p className="mt-0.5 text-snow/70">Loved by 30,000+ shoppers</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AuthBanner
