import { Hero } from "@/components/site/hero";
import { Ticker } from "@/components/site/ticker";
import { WhoWeAre } from "@/components/site/who-we-are";
import { Products } from "@/components/site/products";
import { Process } from "@/components/site/process";
import { Quality } from "@/components/site/quality";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <WhoWeAre />
      <Products />
      <Process />
      <Quality />
      <About />
      <Contact />
    </>
  );
}
