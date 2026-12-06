/** The Nervi homepage. */
import Base from "@corporis/ui/layouts/Base";
import "../styles/nervi.css";
import { site } from "../site";
import Hero from "../sections/Hero";
import ReportsFrom from "../sections/ReportsFrom";
import SixStates from "../sections/SixStates";
import Surfaces from "../sections/Surfaces";
import Machines from "../sections/Machines";
import KeepAwake from "../sections/KeepAwake";
import Protocol from "../sections/Protocol";
import Principles from "../sections/Principles";
import WithCordis from "../sections/WithCordis";
import GetNervi from "../sections/GetNervi";

export default function Home() {
  return (
    <Base product={site.product} title={site.title} description={site.description} path="/" links={site.links} primary={site.primary}>
      <main>
        <Hero />
        <ReportsFrom />
        <SixStates />
        <Surfaces />
        <Machines />
        <KeepAwake />
        <Protocol />
        <Principles />
        <WithCordis />
        <GetNervi />
      </main>
    </Base>
  );
}
