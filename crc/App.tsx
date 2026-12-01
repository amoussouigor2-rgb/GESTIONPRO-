import { useState } from 'react';

export default function App() {
  const [page, setPage] = useState('accueil');

  return (
    <div className="app">
      <header className="header">
        <div className="logo">GESTION<span>PRO</span></div>
        <p>Votre activité sous contrôle.</p>
      </header>

      <main>
        {page === 'accueil' && (
          <section className="welcome">
            <h1>Bienvenue sur GESTIONPRO</h1>
            <p>La gestion intelligente de votre entreprise.</p>
            <button onClick={() => setPage('connexion')}>
              Se connecter
            </button>
            <button className="secondary" onClick={() => setPage('inscription')}>
              Créer mon entreprise
            </button>
          </section>
        )}

        {page === 'connexion' && (
          <section className="form">
            <h2>Connexion</h2>
            <input type="email" placeholder="Adresse e-mail" />
            <input type="password" placeholder="Mot de passe" />
            <button>Se connecter</button>
            <p onClick={() => setPage('accueil')}>Retour à l'accueil</p>
          </section>
        )}

        {page === 'inscription' && (
          <section className="form">
            <h2>Créer mon entreprise</h2>
            <input placeholder="Nom du responsable" />
            <input placeholder="Nom de l'entreprise" />
            <input type="email" placeholder="Adresse e-mail" />
            <input type="password" placeholder="Mot de passe" />
            <button>Créer mon compte</button>
            <p onClick={() => setPage('accueil')}>Retour à l'accueil</p>
          </section>
        )}
      </main>

      <footer>GESTIONPRO © 2026</footer>
    </div>
  );
}
