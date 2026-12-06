import { useState } from "react";
import { StudentContext } from "./StudentContext.js";
import { etudiantsInitiaux } from "../data/student.js";
import image1 from "../assets/imag1.jpg";

function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
      image: nouvelEtudiant.image || image1,
    };

    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantModifie.id ? etudiantModifie : etudiant
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        enregistrerModification,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;