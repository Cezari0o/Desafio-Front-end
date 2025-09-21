import { HomeBanner } from "@/components/sections";

export default function Home() {
  return (
    <div className="flex flex-col">
      <div className="flex items-center w-full">
        <HomeBanner
          bannerSrc={"/home_banner.png"}
          description="Todo o site se encontra com 50% de desconto. Compre agora!"
        />
      </div>
    </div>
  );
}
