/** 03 · Files (Figma 28:500): a ⌘-clicked path opens in your editor. The
 *  picture is the app's snapshot: a printed path under the pointer, with the
 *  terminal's "Open Link (⌘-click)" hint. */
import AppShot from "@corporis/ui/components/AppShot";
import { CORDIS_LIGHTS } from "@corporis/ui/components/CordisWorkspace";
import FeatureText from "../components/FeatureText";
import Glass from "../components/Glass";
import files from "../assets/app/files-dark.png";

export default function Files() {
  return (
    <section id="files" className="chapter" aria-label="Files">
      <div className="container split picture-first">
        <Glass light="var(--files-blue)">
          <AppShot
            shot={{ src: files, width: 1800, height: 1120 }}
            alt="Cordis on gpu-box: rg lists four files, and the pointer over src/polymer_md/forcefield/potential.py shows Open Link (⌘-click)."
            lights={CORDIS_LIGHTS}
            sizes="(max-width: 1100px) calc(100vw - 2 * var(--margin)), 700px"
          />
        </Glass>
        <FeatureText
          eyebrow="Files"
          dot="var(--files-blue)"
          lines={["Your files,", "beside the shell."]}
          lede="Open the Files plugin to browse, preview and transfer files on the same host as your terminal."
          claims={["Browse the terminal’s working directory.", "Open a printed path in your editor.", "Upload and download over the existing connection."]}
        />
      </div>
    </section>
  );
}
