import { useState } from "react";

function StudentForm({
  onAjouterEtudiant,
  onModifierEtudiant,
  etudiantAModifier,
  onAnnuler,
}) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");
  const [erreurs, setErreurs] = useState({});

  function handleImage(e) {
    const fichier = e.target.files[0];
    if (fichier) {
      setImage(URL.createObjectURL(fichier));
    }
  }

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (nom.trim() === "") {
      nouvellesErreurs.nom = "Le nom est obligatoire.";
    }

    if (prenom.trim() === "") {
      nouvellesErreurs.prenom = "Le prénom est obligatoire.";
    }

    if (email.trim() === "") {
      nouvellesErreurs.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nouvellesErreurs.email = "Le format de l'email est invalide.";
    }

    if (telephone.trim() === "") {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire.";
    }

    if (filiere === "") {
      nouvellesErreurs.filiere = "La filière est obligatoire.";
    }

    setErreurs(nouvellesErreurs);

    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validerFormulaire()) {
      return;
    }

    const donnees = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      filiere,
      anneeEtude,
      groupe,
      ville,
      image,
    };

    if (etudiantAModifier) {
      onModifierEtudiant({ ...etudiantAModifier, ...donnees });
    } else {
      onAjouterEtudiant(donnees);

      e.target.reset();
      setNom("");
      setPrenom("");
      setEmail("");
      setTelephone("");
      setFiliere("");
      setAnneeEtude("");
      setGroupe("");
      setVille("");
      setImage("");
      setErreurs({});
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h2>{etudiantAModifier ? "Modifier un étudiant" : "Ajouter un étudiant"}</h2>

      <label htmlFor="nom">Nom</label>
      <input
        type="text"
        id="nom"
        name="nom"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
      />
      {erreurs.nom && <p className="erreur">{erreurs.nom}</p>}

      <label htmlFor="prenom">Prénom</label>
      <input
        type="text"
        id="prenom"
        name="prenom"
        placeholder="Prénom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
        required
      />
      {erreurs.prenom && <p className="erreur">{erreurs.prenom}</p>}

      <label htmlFor="email">Email</label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="exemple@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      {erreurs.email && <p className="erreur">{erreurs.email}</p>}

      <label htmlFor="telephone">Téléphone</label>
      <input
        type="tel"
        id="telephone"
        name="telephone"
        placeholder="+216 99 999 999"
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
        required
      />
      {erreurs.telephone && <p className="erreur">{erreurs.telephone}</p>}

      <label htmlFor="filiere">Filière</label>
      <select
        id="filiere"
        name="filiere"
        value={filiere}
        onChange={(e) => setFiliere(e.target.value)}
        required
      >
        <option value="">-- Choisir une filière --</option>
        <option value="Génie Logiciel et Systèmes d'Information">
          Génie Logiciel et Systèmes d'Information
        </option>
        <option value="Licence Computer Science">Licence Computer Science</option>
        <option value="Licence Business Computing">Licence Business Computing</option>
      </select>
      {erreurs.filiere && <p className="erreur">{erreurs.filiere}</p>}

      <label htmlFor="anneeEtude">Année d'étude</label>
      <input
        type="text"
        id="anneeEtude"
        name="anneeEtude"
        placeholder="2ème année"
        value={anneeEtude}
        onChange={(e) => setAnneeEtude(e.target.value)}
      />

      <label htmlFor="groupe">Groupe</label>
      <input
        type="text"
        id="groupe"
        name="groupe"
        placeholder="GLSI 2"
        value={groupe}
        onChange={(e) => setGroupe(e.target.value)}
      />

      <label htmlFor="ville">Ville</label>
      <input
        type="text"
        id="ville"
        name="ville"
        placeholder="Mahdia"
        value={ville}
        onChange={(e) => setVille(e.target.value)}
      />

      <label htmlFor="photo">Photo</label>
      <input
        type="file"
        id="photo"
        name="photo"
        accept="image/*"
        onChange={handleImage}
      />

      <button type="submit">
        {etudiantAModifier ? "Enregistrer" : "Ajouter"}
      </button>

      {etudiantAModifier && (
        <button type="button" className="annuler" onClick={onAnnuler}>
          Annuler
        </button>
      )}
    </form>
  );
}

export default StudentForm;