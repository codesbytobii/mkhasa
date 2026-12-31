import Link from "next/link";
// import desktopHero from "../assets/images/tomford_desktop.webp";
// import mobileHero from "../assets/images/tomford.webp";
import desktopHero from "../assets/images/newyear2.webp";
import mobileHero from "../assets/images/newyear2mobile.webp";
import { toProductPath } from "../utils/paths";
// import amberDesktop from "../assets/images/hero section desktop (5).jpg";

export const SwiperCard = () => {
  const image2Src = desktopHero?.src || Assaf;
  const image2mobSrc = mobileHero?.src || Assaf;

  return (

    <div className="w-full max-h-screen rounded-3xl md:h-screen overflow-y-hidden   "> 
    {/* <Link href={toProductPath("Assaf Tobacco Jam 50 Extrait de Parfum 100ml")} style={{ display: "contents" }}>*/}
    <Link href="/brands/rayhaan" style={{ display: "contents" }}>
     <div className="bg-image1 h-screen">
         <div className="">
           <img
             src={image2Src}
             fetchPriority="high"
             className="block lg:block cursor-pointer object-cover bg-no-repeat absolute bottom-0 top-0 right-0 left-0 w-full h-full"
             alt="Assaf product image"
             />
           <img
             src={image2mobSrc}
             alt="Assaf product image"
             fetchPriority="high"
             className="hidden lg:hidden cursor-pointer object-cover bg-no-repeat absolute bottom-0 top-0 right-0 left-0 w-full h-full"
           />
       </div>
         </div>
         </Link>
       </div>
  );
};
