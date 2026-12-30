import { Button } from "./ui/Button";
import image3 from "../assets/images/slide3desk.webp";
import image3mob from "../assets/images/slide3mob.webp";
import desktopHero from "../assets/images/banner1.webp";
import mobileHero from "../assets/images/banner1mobile.webp";
import Link from "next/link";
import { toProductPath } from "../utils/paths";
export const SwiperCard4 = () => {
  const image3Src = desktopHero?.src || aura;
  const image3mobSrc = mobileHero?.src || aura;

  return (

    <div className="max-h-screen w-full rounded-3xl md:h-screen overflow-y-hidden   ">
      <Link href="/" style={{ display: "contents" }}>
        <div className="bg-second-card-image h-screen">
          <div className="">

            <img
            alt="shop closed"
              src={image3Src}
              fetchPriority="high"
              className="block lg:block cursor-pointer object-cover bg-no-repeat absolute bottom-0 top-0 right-0 left-0 w-full h-full"
            />
            <img
            alt="shop closed"
              src={image3mobSrc}
              fetchPriority="high"
              className="hidden lg:hidden cursor-pointer object-cover bg-no-repeat absolute bottom-0 top-0 right-0 left-0 w-full h-full"
            />
          </div>
        </div>
      </Link>
    </div>
  );
};



