/** MDX `table` (Figma 30:256): a hairline card with a tinted header row. The
 *  first column names the row, so it is set in the primary colour. */
import type { ComponentProps } from "react";
import s from "./Table.module.css";

export default function Table(props: ComponentProps<"table">) {
  return (
    <div className={s.wrap}>
      <table {...props} className={s.table} />
    </div>
  );
}
