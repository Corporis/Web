/** 06 · Principles (Figma 27:352): what Nervi will never do. */
import Display from "@corporis/ui/components/Display";
import Light from "../components/Light";
import s from "./Principles.module.css";

const facts = [
  { title: "Memory-only runtime", text: "Nothing touches disk." },
  { title: "Fail-open hooks", text: "Plugins never wait on Nervi." },
  { title: "Out of scope on purpose", text: "No control, no cloud, no history." },
];

export default function Principles() {
  return (
    <section className={`${s.principles} container`} aria-label="Principles">
      <Light x="18.75%" y="40px" w="62.5%" h="400px" color="var(--light-sky)" strength={0.08} blur={50} />
      <Display className={s.headline} align="center" lines={["It shows.", "It never steers."]} />
      <p className={s.lede}>Nervi never runs, approves or types into an agent.</p>
      <ul className={s.facts} data-reveal="">
        {facts.map((f) => (
          <li key={f.title} className={s.fact}>
            <p className={s.title}>{f.title}</p>
            <p className={s.text}>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
