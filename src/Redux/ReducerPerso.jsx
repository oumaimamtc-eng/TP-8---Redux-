import { SET_NAME, SET_CLASS, SET_STAT } from "./ActionsTypes";

const initialState = {
  name: "Aventurier",
  class: "warrior",
  stats: {
    strength: 5,
    intelligence: 5,
    agility: 5,
  },
  totalPoints: 15,
};

export default function ReducerPerso(initialState, action) {
  switch (action.type) {
    case SET_NAME:
      return { ...initialState, name: action.payload };

    case SET_CLASS:
      return { ...initialState, class: action.payload };

    case SET_STAT:
      const newStats = {
        ...initialState.stats,
        [action.payload.stat]: action.payload.value,
      };

      const total =
        newStats.strength +
        newStats.intelligence +
        newStats.agility;

      return {
        ...initialState,
        stats: newStats,
        totalPoints: total,
      };

    default:
      return initialState;
  }
}
