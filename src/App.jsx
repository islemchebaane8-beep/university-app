import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import  Image  from './assets/hero.png'
const etudiant={

  nom:'islem chebaane',
  email:'islemchebaane8@gamil.com ',
  tel:50960904,
  filiere:'Génie logiciel et systéme information ',
  groupe:'GLSI D/1',
  ville:'Mahdia',
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <center><h1>Fiche etudiant</h1></center><br></br>
      <strong>Nom & Prenom:</strong>{etudiant.nom}<br></br>
      <strong>email:</strong>{etudiant.email}<br></br>
      <strong>telephone:</strong>{etudiant.tel}<br></br>
      <strong>filiere:</strong>{etudiant.filiere}<br></br>
      <strong>Annee d'etude:</strong>{etudiant.annee}<br></br>
      <strong> Groupe:</strong>{etudiant.groupe}<br></br>
      <strong>ville:</strong>{etudiant.ville}<br></br>
      <a href="mailto:$etudiant.email"> <button type="submit">contacter</button></a>


    </div>
  )
}

export default App
