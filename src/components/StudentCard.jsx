import { useState } from "react";
import { Link } from "react-router-dom";

function StudentCard(props) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function basculerCoordonnees() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  const ville = props.ville || "Non renseignée";

  return (
    <div className="card">
      <img src={props.image} alt={"Photo de " + props.prenom} />
      <h1>Fiche étudiant</h1>
      <p><strong>Nom & Prénom :</strong> {props.prenom} {props.nom}</p>

      {coordonneesVisibles && (
        <>
          <p><strong>Email :</strong> {props.email}</p>
          <p><strong>Téléphone :</strong> {props.telephone}</p>
        </>
      )}

      <p><strong>Filière :</strong> {props.filiere}</p>
      <p><strong>Année d'étude :</strong> {props.anneeEtude}</p>
      <p><strong>Groupe :</strong> {props.groupe}</p>
      <p><strong>Ville :</strong> {ville}</p>

      <button onClick={basculerCoordonnees}>
        {coordonneesVisibles
          ? "Masquer les coordonnées"
          : "Afficher les coordonnées"}
      </button>

      <button onClick={() => props.onModifier(props.etudiant)}>
        Modifier
      </button>

      <button onClick={() => props.onSupprimer(props.id)}>
        Supprimer
      </button>

      <p>
        <Link to={"/etudiants/" + props.id}>Voir les détails</Link>
      </p>
    </div>
  );
}

export default StudentCard;