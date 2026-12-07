/** 02 · One connection (Figma 28:465, motion 33:399): the lease diagram. Lines
 *  draw in (450ms each, 180ms apart), nodes follow, then packets run 1s. */
import type { CSSProperties } from "react";
import { cx } from "@corporis/ui/cx";
import FeatureText from "../components/FeatureText";
import s from "./Connection.module.css";

const branches = [
  { title: "Terminal", detail: "shell, or tmux attach-session" },
  { title: "tmux commands", detail: "a second channel, no typing" },
  { title: "Files plugin", detail: "Browse and transfer over SFTP" },
  { title: "Ports", detail: "your loopback ports, forwarded" },
];

const vars = (v: Record<string, string | number>) => v as CSSProperties;

function Node({ title, detail, delay, className }: { title: string; detail: string; delay: number; className?: string }) {
  return (
    <div className={cx(s.node, className)} style={vars({ "--d": `${delay}ms` })}>
      <p className="t-label">{title}</p>
      <p className="t-eyebrow">{detail}</p>
    </div>
  );
}

function Line({ className, delay, packet }: { className: string; delay: number; packet: number }) {
  return (
    <span className={cx(s.line, className)} style={vars({ "--d": `${delay}ms` })}>
      <span className={s.packet} style={vars({ "--p": packet })} />
    </span>
  );
}

export default function Connection() {
  return (
    <section className="chapter" aria-label="One connection">
      <div className="container">
        <FeatureText
          align="center"
          eyebrow="At the centre"
          dot="var(--ember-amber)"
          lines={["One connection", "at the centre."]}
          lede="Your shell, tmux sessions, files and ports share one authenticated connection. Sign in once, then open the tools you need."
        />

        <figure className={s.stage} data-reveal="">
          <figcaption className="sr-only">
            gpu-box, reached over ssh, ProxyJump or a tunnel, gives one authenticated connection: the lease.
            The terminal, tmux commands, files and ports all ride on it.
          </figcaption>
          <div className={s.diagram} aria-hidden="true">
            <Node className={s.host} title="gpu-box" detail="ssh · ProxyJump · tunnel" delay={100} />
            <Line className={s.l1} delay={400} packet={0} />
            <Node className={s.lease} title="Lease" detail="one authenticated connection" delay={1040} />
            <Line className={s.l2} delay={580} packet={1} />
            <div className={s.branches}>
              <span className={s.trunk} style={vars({ "--d": "760ms" })} />
              {branches.map((b, i) => (
                <div key={b.title} className={s.branch} style={vars({ "--i": i })}>
                  <Line className={s.twig} delay={940 + i * 180} packet={2 + i} />
                  <Node title={b.title} detail={b.detail} delay={1180 + i * 140} />
                </div>
              ))}
            </div>
            <p className={`${s.note} t-eyebrow`}>localhost: a second process instead of a second channel</p>
          </div>
        </figure>
      </div>
    </section>
  );
}
