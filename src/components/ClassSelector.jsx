import { useDispatch, useSelector } from "react-redux";
import { setClass } from "../Redux/ActionsCreators";

export default function ClassSelector() {
  const classe = useSelector((state) => state.class);
  const dispatch = useDispatch();

  return (
    <>
      {["⚔️ Guerrier", "🧙 Mage", "🏹 Archer"].map((c) => (
        <label key={c}>
          <input
            type="radio"
            checked={classe === c}
            onChange={() => dispatch(setClass(c))}
          />
          {c}
        </label>
      ))}
    </>
  );
}
