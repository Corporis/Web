/** The Cordis homepage. */
import Base from "@corporis/ui/layouts/Base";
import "../styles/cordis.css";
import { site } from "../site";
import Hero from "../sections/Hero";
import Reaches from "../sections/Reaches";
import Tmux from "../sections/Tmux";
import Connection from "../sections/Connection";
import Files from "../sections/Files";
import Mac from "../sections/Mac";
import Sdk from "../sections/Sdk";
import Platforms from "../sections/Platforms";
import Family from "../sections/Family";
import Get from "../sections/Get";

export default function Home() {
  return (
    <Base product={site.product} title={site.title} description={site.description} path="/" links={site.links} primary={site.primary}>
      <main>
        <Hero />
        <Reaches />
        <Tmux />
        <Connection />
        <Files />
        <Mac />
        <Sdk />
        <Platforms />
        <Family />
        <Get />
      </main>
    </Base>
  );
}
