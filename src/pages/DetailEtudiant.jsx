import { useParams, Link } from "react-router-dom";
import { etudiantsInitiaux } from "../data/student.js";

function DetailEtudiant() {
  const { id } = useParams();

  const etudiant = etudiantsInitiaux.find(
    (e) => e.id === Number(id)
  );

  if (!etudiant) {
    return (
      <div className="page">
        <h2>Étudiant introuvable</h2>
        <Link to="/etudiants">Retour à la liste</Link>
      </div>
    );
  }

  return (
    <div className="page detail">
      <img src={etudiant.image} alt={"Photo de " + etudiant.prenom} />
      <h2>{etudiant.prenom} {etudiant.nom}</h2>
      <p><strong>Email :</strong> {etudiant.email}</p>
      <p><strong>Téléphone :</strong> {etudiant.telephone}</p>
      <p><strong>Filière :</strong> {etudiant.filiere}</p>
      <p><strong>Année d'étude :</strong> {etudiant.anneeEtude}</p>
      <p><strong>Groupe :</strong> {etudiant.groupe}</p>
      <p><strong>Ville :</strong> {etudiant.ville || "Non renseignée"}</p>
      <Link to="/etudiants">Retour à la liste</Link>
    </div>
  );
}

export default DetailEtudiant;