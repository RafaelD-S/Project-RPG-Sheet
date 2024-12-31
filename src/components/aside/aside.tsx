import { Iaside } from "./models/asideInterface";
import "./aside.scss";

export default function Aside({ children, boxClass, containerClass }: Iaside) {
  return (
    <>
      <aside className={`aside ${boxClass}`}>
        <section className={`aside__container ${containerClass}`}>{children}</section>
      </aside>
    </>
  );
}
