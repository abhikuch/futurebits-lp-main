import JsonLd, { breadcrumbJsonLd, webPageJsonLd } from "@/components/seo/JsonLd";
import HomeBeliefs from "@/components/home/HomeBeliefs";
import HomeClose from "@/components/home/HomeClose";
import HomeFaq from "@/components/home/HomeFaq";
import HomeHero from "@/components/home/HomeHero";
import HomeOffers from "@/components/home/HomeOffers";
import HomeProof from "@/components/home/HomeProof";
import HomeTracks from "@/components/home/HomeTracks";
import HomeWork from "@/components/home/HomeWork";
import SiteFooter from "@/components/shared/SiteFooter";
import TopNavbar from "@/components/shared/TopNavbar";
import logo from "@/assets/logo.svg";
import { buildRouteMetadata, ROUTES, SITE_URL } from "@/config/site";

export const metadata = buildRouteMetadata("home");

export default function HomePage() {
  const breadcrumbItems = [{ name: "Home", url: SITE_URL }];
  return (
    <>
      <JsonLd data={[webPageJsonLd({ path: ROUTES.home.path, name: ROUTES.home.title, description: ROUTES.home.description, image: ROUTES.home.ogImage, breadcrumbItems }), breadcrumbJsonLd(breadcrumbItems, ROUTES.home.path)]} />
      <TopNavbar />
      <main id="main-content" className="fb-home-page min-h-screen bg-[#060618] text-white">
        <HomeHero /><HomeOffers /><HomeWork /><HomeProof /><HomeTracks /><HomeBeliefs /><HomeFaq /><HomeClose />
      </main>
      <SiteFooter logo={logo} homePath={ROUTES.home.path} backgroundClassName="bg-[#050512]" />
    </>
  );
}
