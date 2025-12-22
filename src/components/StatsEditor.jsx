import { useDispatch, useSelector } from "react-redux";
import { setStat } from "../Redux/ActionsCreators";

export default function StatsEditor() {
  const stats = useSelector((state) => state.stats);
  const total = useSelector((state) => state.totalPoints);
  const dispatch = useDispatch();
  const labels = {
    strength: "💪 Force",
    intelligence: "🧠 Intelligence",
    agility: "🤸 Agilité",
  };

  return (
    <>
      {Object.keys(stats).map((stat) => (
        <div className="stat" key={stat}>
          <span>{labels[stat]}</span>

          <input
            type="number"
            min="0"
            max="5"
            value={stats[stat]}
            onChange={(e) =>
              dispatch(setStat(stat, Number(e.target.value)))
            }
          />
        </div>
      ))}

      <p className="total">⚡ Total : {total} / 15</p>
    </>
  );
}
