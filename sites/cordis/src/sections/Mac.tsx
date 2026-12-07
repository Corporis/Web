/** 04 · At home on a Mac (Figma 29:280): eight native touches in two rows. */
import type { CSSProperties } from "react";
import FeatureText from "../components/FeatureText";
import s from "./Mac.module.css";

const rows = [
  [
    { title: "Host library in iCloud", detail: "Your saved hosts sync between your Mac and iPhone." },
    { title: "Keys in the Secure Enclave", detail: "Never leaves the Mac. Touch ID signs." },
    { title: "Pick up on iPhone", detail: "Open a saved host when you’re away from your desk." },
    { title: "Hosts in Finder", detail: "Every host in Finder’s sidebar." },
  ],
  [
    { title: "Quick terminal", detail: "Drops over any app." },
    { title: "Shortcuts", detail: "Run, upload, download." },
    { title: "Password managers", detail: "Import from your password manager." },
    { title: "Zen", detail: "Hide all chrome." },
  ],
];

export default function Mac() {
  return (
    <section className="chapter" aria-label="macOS">
      <div className="container">
        <FeatureText
          align="center"
          eyebrow="macOS"
          dot="var(--text-primary)"
          lines={["Native where", "it counts."]}
          lede="Drawn on the GPU. Keychain, iCloud and Finder stay the Mac’s own."
        />
        <div className={s.grid}>
          {rows.map((row, r) => (
            <ul key={r} className={s.row} data-reveal="" style={{ "--reveal-delay": `${r * 100}ms` } as CSSProperties}>
              {row.map((cell) => (
                <li key={cell.title} className={s.cell}>
                  <h3 className={`t-body-m ${s.title}`}>{cell.title}</h3>
                  <p className={`t-body-s ${s.detail}`}>{cell.detail}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
