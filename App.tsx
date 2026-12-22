import { Preloader } from "./components/Bits";
import { Classes } from "./sections/Classes";
import { Outro, Quiz } from "./sections/End";
import { Isomers } from "./sections/Isomers";
import { Naming, Series } from "./sections/Naming";
import { Physical } from "./sections/Physical";
import { Body, Making } from "./sections/Practice";
import { Reactions } from "./sections/Reactions";
import { Definition, Hero, Nav } from "./sections/Top";

export default function App() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Definition />
        <Classes />
        <Series />
        <Naming />
        <Isomers />
        <Physical />
        <Reactions />
        <Making />
        <Body />
        <Quiz />
      </main>
      <Outro />
    </>
  );
}
