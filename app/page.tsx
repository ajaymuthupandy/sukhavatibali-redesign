import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import { Difference, Programs, Sanctuary } from "@/components/Sections";
import { Contact, Footer, Guests, Space } from "@/components/Sections2";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <Sanctuary />
        <Programs />
        <Difference />
        <Guests />
        <Space />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
