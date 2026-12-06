import { useState, useContext } from "react";
import StudentForm from "../components/StudentForm.jsx";
import StudentCard from "../components/StudentCard.jsx";
import { StudentContext } from "../context/StudentContext.js";

function Etudiants() {
  const {
    etudiants,
    ajouterEtudiant,
    supprimerEtudiant,
    enregistrerModification,
  } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function validerModification(etudiantModifie) {
    enregistrerModification(etudiantModifie);
    setEtudiantAModifier(null);
  }

  const texte = recherche.trim().toLowerCase();

  const etudiantsFiltres = etudiants.filter(
    (etudiant) =>
      etudiant.nom.toLowerCase().includes(texte) ||
      etudiant.prenom.toLowerCase().includes(texte) ||
      etudiant.filiere.toLowerCase().includes(texte)
  );

  return (
    <div>
      <div className="actions">
        <input
          type="text"
          placeholder="Rechercher par nom, prénom ou filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "ajout"}
        onAjouterEtudiant={ajouterEtudiant}
        onModifierEtudiant={validerModification}
        etudiantAModifier={etudiantAModifier}
        onAnnuler={() => setEtudiantAModifier(null)}
      />

      <div className="container">
        {etudiantsFiltres.length === 0 && <p>Aucun étudiant trouvé.</p>}
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            etudiant={etudiant}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </div>
    </div>
  );
}

export default Etudiants;