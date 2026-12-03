import type { AuthBannerProps } from "../../types/Common"

const socialButtonClass = "btn btn-outline w-full"

const SocialLogin = ({ usePage }: AuthBannerProps) => {
    return (
        <>
            <div className="grid grid-cols-2 gap-3">
                <button type="button" className={socialButtonClass}>
                    <svg className="size-[18px]" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
                    </svg>
                    Google
                </button>
                <button type="button" className={socialButtonClass}>
                    <svg className="size-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94.12.02.24.03.36.03.9 0 2.02-.55 2.46-1.36z" />
                    </svg>
                    Apple
                </button>
            </div>
            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-line" />
                <span className="text-xs text-muted">
                    {usePage === "login" ? "or sign in with email" : "or sign up with email"}
                </span>
                <div className="h-px flex-1 bg-line" />
            </div>
        </>
    )
}

export default SocialLogin
