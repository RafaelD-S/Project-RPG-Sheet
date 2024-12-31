import Aside from "../aside/aside";
import CharacterItem from "../characterItem/characterItem";
import "./combat.scss";

export default function Combat() {
  return (
    <>
      <Aside boxClass="combat" containerClass="combat__container">
        <div className="combat__damage">
          <h2>Danos</h2>
          <div className="combat__damage__container">
            <CharacterItem state="empty" />
          </div>
        </div>
        <div className="combat__damage">
          <h2>Danos</h2>
          <div className="combat__damage__container">
            <CharacterItem state="empty" />
          </div>
        </div>
      </Aside>
    </>
  );
}
