import { useSelector } from "react-redux";

export default function CharacterPreview() {
  const perso = useSelector((state) => state);

  return (
    <>
      <h3>Aperçu du personnage</h3>
      <p>Nom : {perso.name}</p>
      <p>Classe : {perso.class}</p>
      <p>Statistiques :</p>
      <ul>
        <li>💪 Force : {perso.stats.strength}</li>
        <li>🧠 Intelligence : {perso.stats.intelligence}</li>
        <li>🤸 Agilité : {perso.stats.agility}</li>
      </ul>
      <p>Puissance ⚡ {perso.totalPoints}</p>
    </>
  );
}
