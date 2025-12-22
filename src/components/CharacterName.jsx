import { useDispatch, useSelector } from "react-redux";
import { setName } from "../Redux/ActionsCreators";

export default function CharacterName() {
  const name = useSelector((state) => state.name);
  const dispatch = useDispatch();

  return (
    <input
      type="text"
      value={name}
      onChange={(e) => dispatch(setName(e.target.value))}
    />
  );
}
