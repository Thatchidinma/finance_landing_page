import Facebook from "./icons/Facebook"
import Hamburger from "./icons/Hamburger"
import Medium from "./icons/Medium"
import Twitter from "./icons/Twitter"

const Navbar = () => {
    return (
        <nav className=" dark:text-primary flex justify-between mx-3 md:mx-[133px] pt-10 md:pt-[77px]">
            <div className="hidden md:flex gap-[26px] dark:text-inherit  text-[#4F4F4F] ">
                <a href="#">
                    <Twitter />
                </a>
                <a href="#">
                    <Facebook />
                </a>
                <a href="#">
                    <Medium />
                </a>

            </div>
            <div className="flex items-center gap-[6.31px]">
                <svg width="35" height="42" viewBox="0 0 35 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="0.161987" width="9.45407" height="41.5979" rx="4.72703" fill="#6FCF97" />
                    <path d="M13.2358 17.6989C13.2358 15.3234 15.1616 13.3977 17.5371 13.3977C19.9126 13.3977 21.8383 15.3234 21.8383 17.6989V29.1689C21.8383 31.5444 19.9126 33.4701 17.5371 33.4701C15.1616 33.4701 13.2358 31.5444 13.2358 29.1689V17.6989Z" fill="#27AE60" />
                    <rect x="13.2358" y="2.05286" width="8.60246" height="10.0362" rx="4.30123" fill="#27AE60" />
                    <rect x="25.7773" y="15.7194" width="8.60246" height="10.0362" rx="4.30123" fill="#6FCF97" />
                </svg>
                <div className="maven-pro text-lg md:text-[25.64px] font-medium text-[#2E2E2E] dark:text-white">Finance</div>
            </div>
            <div className="">
                <Hamburger />
            </div>
        </nav>
    )
}

export default Navbar