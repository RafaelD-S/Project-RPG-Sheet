import "./characterItem.scss";
import { IcharacterItem } from "./models/characterItemInterface";

export default function CharacterItem({ state }: IcharacterItem) {
  return (
    <>
      <div className={`characterItem characterItem--${state}`}>
        {state === "empty" && <div className="characterItem__title--empty">Adcionar novo item</div>}
        {state === "edit" && <div className="characterItem__title--edit">Configure o seu item</div>}
      </div>
    </>
  );
}
