/** The 404 page Rspress writes for every site: the shared chrome and a way home. */
import Base from "../layouts/Base";
import Display from "../components/Display";
import Button from "../components/Button";
import { family, type Product } from "../family";
import s from "./NotFound.module.css";

export default function NotFound({ product }: { product: Product }) {
  const name = family[product].name;
  return (
    <Base product={product} title={`Not found — ${name}`} description="This page does not exist." path="/404.html" theme="dark">
      <main className={`container ${s.page}`}>
        <Display as="h1" align="center" lines={["Nothing here.", "Try the start."]} />
        <Button size="l" href="/">{`${name} home`}</Button>
      </main>
    </Base>
  );
}
