import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../data/siteConfig";

export function AnnouncementBar() {
  return (
    <div className="bg-[#292722] text-[#F8F7F4] px-3 sm:px-4 py-2 text-center border-b border-[#3D3A33]">
      <p className="m-0 text-[10px] sm:text-[11px] font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase leading-snug">
        <span>{SITE_CONFIG.announcementText}</span>
        <Link
          to="/shop"
          className="ml-2.5 underline underline-offset-4 text-[#E8E1EE] hover:text-[#FFFFFF] font-semibold whitespace-nowrap"
        >
          Shop Now
        </Link>
      </p>
    </div>
  );
}
