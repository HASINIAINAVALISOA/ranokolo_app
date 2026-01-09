import React, { useState } from 'react';
import './App.css';

// --- COMPOSANTS DÉCLARÉS À L'EXTÉRIEUR (Pour éviter l'erreur ESLint) ---

const Accueil = () => (
  <div className="accueil-layout">
    <div className="accueil-text-content">
      <p>Chez <strong>RANOKOLO</strong>, nous croyons que le développement durable de Madagascar repose sur des femmes et des hommes outillés, confiants et capables d’agir.</p>
      <p>Notre mission est claire : <strong>Renforcer les capacités des acteurs du développement</strong>, qu’ils soient entrepreneurs, formateurs, responsables associatifs, étudiants ou agents publics , en leur offrant des ressources, des formations et un accompagnement adaptés à leurs réalités.</p>
      
      <h3>Nous visons à :</h3>
      <ul className="objectifs-liste">
        <li>🔍 <strong>Identifier les besoins réels</strong> des porteurs de projets et des professionnels en quête de montée en compétences.</li>
        <li>🧠 <strong>Transmettre des savoirs pratiques et contextualisés, </strong>en lien avec les enjeux locaux et les standards internationaux.</li>
        <li>🛠️ <strong>Outiller les initiatives par</strong> des formations et du conseil, des études et des espaces collaboratifs.</li>
        <li>🌱 <strong>Favoriser l’émergence de projets durables et innovants</strong>, en accompagnant leur structuration et leur pré-accélération.</li>
        <li>📚 <strong>Créer un écosystème d’apprentissage</strong> , grâce à notre bibliothèque numérique, nos salles équipées et nos ressources pédagogiques.</li>
      </ul>
    </div>
    <div className="accueil-sidebar-images">
      {/* Remplacez les textes par vos balises <img src="..." /> une fois vos images prêtes */}
      <div className="img-frame"><img src="/font_ranokolo.jpg" alt="font_ranokolo"/></div>
      <div className="img-frame"><img src="/ranokolo_font2.jpg" alt="ranokolo_font2"/></div>
      <div className="img-frame"><img src="/ranokolo_font3.jpg" alt="ranokolo_font3"/></div>
    </div>
  </div>
);

const Connexion = ({ onLogin }) => (
  <div className="login-wrapper">
    <div className="login-card">
      <h2>Connexion</h2>
      <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        <input type="email" placeholder="Adresse email" required className="input-field" />
        <input type="password" placeholder="Mot de passe" required className="input-field" />
        <div className="button-group">
          <button type="submit" className="btn-primary">Connexion</button>
          <button type="reset" className="btn-secondary">Effacer</button>
        </div>
        <button type="button" className="btn-link">Mot de passe oublié ?</button>
      </form>
    </div>
  </div>
);
const Offres = () => {
  const ponctuelles = [
    { id: 1, titre: "Statistique de base appliquée à la recherche", date: "Du 09-12 JAN 2026", img: "stat_affiche.jpg" },
    { id: 2, titre: "Mendeley pour la recherche", date: "Du 22-24 JAN 2026", img: "mendeley_affiche.png" }
  ];

  const permanentes = [
    { id: 3, titre: "LOCATION SALLE", date: "Disponible à la demande", img: "font_ranokolo.jpg" },
    { id: 4, titre: "Technique de recherche documentaire", date: "Chaque samedi", img: "recherche_affiche.jpg" },
    { id: 5, titre: "ZOTERO pour les débutants", date: "Chaque samedi", img: "zotero_affiche.jpg" }
  ];

  const renderGrid = (liste) => (
    <div className="offres-grid">
      {liste.map(o => (
        <div key={o.id} className="offre-card">
          <div className="card-image-container">
            {/* L'image de l'affiche comme sur votre capture */}
            <img src={o.img} alt={o.titre} />
          </div>
          <div className="card-footer-text">
            <p className="main-text">{o.titre}</p>
            <p className="sub-text">{o.date}</p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="offres-page-container">
      <h2 className="categorie-header">Nos offres <span>Ponctuelles / En cours</span></h2>
      {renderGrid(ponctuelles)}
      
      <h2 className="categorie-header">Offres <span>Permanentes / Disponibles à la demande</span></h2>
      {renderGrid(permanentes)}
    </div>
  );
};
const Inscription = () => {
  return (
    <div className="inscription-container">
      <div className="form-box">
        {/* Liste déroulante des offres */}
        <select className="form-input">
          <option value="">-- Offre choisie --</option>
          <option value="stat">Statistique de base appliquée</option>
          <option value="mendeley">Mendeley pour la recherche</option>
          <option value="zotero">Zotero pour les débutants</option>
          <option value="salle">Location de salle</option>
        </select>
<br />
        <input type="text" placeholder="Nom et prénom" className="form-input" />
        <br />
        <input type="email" placeholder="Adresse email" className="form-input" />
        <br />
        <input type="tel" placeholder="Numéro de téléphone principal" className="form-input" />
        <br />
        <input type="tel" placeholder="Numéro de téléphone secondaire / WhatsApp" className="form-input" />
        <br />

        <select className="form-input">
          <option value="ligne">En ligne</option>
          <option value="presentiel">Présentiel</option>
        </select>
<br />
        <textarea placeholder="Message complémentaire" className="form-input textarea-field"></textarea>
<br />
        <div className="form-buttons">
          <button type="submit" className="btn-submit">Envoyer</button>
          <button type="reset" className="btn-submit">Supprimer</button>
        </div>
      </div>
    </div>
  );
};
const APropos = () => {
  return (
    <div className="propos-container">
      <div className="propos-card">
        {/* Qui sommes-nous ? */}
        <div className="propos-section">
          <div className="propos-icon-header">
            <img src="/icon_globe.jpeg" alt="Globe" className="propos-section-icon" /> {/* Image 2 */}
            <h3>Qui sommes-nous ?</h3>
          </div>
          <p>
           <strong> RANOKOLO </strong>est un cabinet de formation et de conseil basé à <strong>Ankadivato, Villa MINO II2L 110FAC, Antananarivo</strong>.
            Notre vocation est de <strong>renforcer les capacités des acteurs du développement à Madagascar,</strong>
            en offrant des formations, des services d'accompagnement et des espaces collaboratifs adaptés aux besoins
            des professionnels, des entrepreneurs et des organisations.
          </p>
        </div>

        {/* Notre vision */}
        <div className="propos-section">
          <div className="propos-icon-header">
            <img src="/icon_target.png" alt="Cible" className="propos-section-icon" /> {/* Image 3 */}
            <h3>Notre vision</h3>
          </div>
          <p>
            Construire un écosystème où chaque acteur du développement dispose des compétences, des outils et de l'accompagnement
            nécessaires pour <strong>transformer ses idées en projets durables </strong>et contribuer activement au progrès de Madagascar.
          </p>
        </div>

        {/* Notre mission */}
        <div className="propos-section">
          <div className="propos-icon-header">
            <img src="/icon_lightbulb.png.jpg" alt="Ampoule" className="propos-section-icon" /> {/* Image 4 */}
            <h3>Notre mission</h3>
          </div>
          <ul>
            <li><strong>Former et accompagner </strong>les individus et organisations pour accroître leur impact.</li>
            <li><strong>Faciliter l'accès aux ressources </strong>grâce à une bibliothèque numérique et des espaces modernes.</li>
            <li><strong>Encourager l'innovation et l'entrepreneuriat </strong>par la pré-accélération de projets et d'entreprises.</li>
            <li><strong>Créer des synergies </strong>entre acteurs du développement à travers des rencontres et des collaborations.</li>
          </ul>
        </div>

        {/* Nos valeurs */}
        <div className="propos-section">
          <div className="propos-icon-header">
            <img src="/icon_building.png" alt="Bâtiment" className="propos-section-icon" /> {/* Image 5 */}
            <h3>Nos valeurs</h3>
          </div>
          <p>
            <strong>Accessibilité :</strong> des services ouverts à tous, adaptés aux réalités locales.<br />
            <strong>Innovation :</strong> intégration du numérique et de nouvelles méthodes pédagogiques.<br />
            <strong>Collaboration :</strong> mise en réseau et travail collectif.<br />
            <strong>Qualité :</strong> rigueur, clarté et pertinence dans nos offres.
          </p>
        </div>

        {/* Contact */}
        <div className="propos-section contact-details">
          <div className="propos-icon-header">
            <img src="/icon_phone-call.png" alt="Adresse" className="propos-section-icon" /> {/* Image 7 */}
            <h3>Contact</h3>
          </div>
          <div className="contact-item-icon">
            <img src="/icon_location.png.jpg" alt="Adresse" className="small-contact-icon" /> <strong>Adresse :</strong> Ankadivato, Villa MINO II2L 110FAC
          </div>
          <div className="contact-item-icon">
            <img src="/icon_phone.png" alt="Téléphone" className="small-contact-icon" /> <strong>Téléphones :</strong> +261 38 22 151 57 / +261 32 77 371 29
          </div>
          <div className="contact-item-icon">
            <img src="/icon_email.png" alt="Email" className="small-contact-icon" /> <strong>Email : </strong>ranokolo2025@gmail.com
          </div>
          <div className="contact-item-icon">
            <img src="/icon_facebook.png" alt="Facebook" className="small-contact-icon" /> <strong>Facebook :</strong> Ranokolo
          </div>
        </div>

      </div>
    </div>
  );
};

// --- COMPOSANT PRINCIPAL ---

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem('lastPage') || 'accueil';
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
React.useEffect(() => {
    localStorage.setItem('lastPage', currentPage);
  }, [currentPage]);
  // Fonction pour gérer la connexion
  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('accueil');
  };

  // Fonction pour gérer la déconnexion
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('accueil');
  };

  return (
    <div className="app-container">
      <header className="navbar-custom">
        <nav>
          <ul className="nav-tabs">
            <li 
              className={currentPage === 'accueil' ? 'tab-active' : 'tab-item'} 
              onClick={() => setCurrentPage('accueil')}
            >
              Accueil
            </li>
            <li 
              className={currentPage === 'offres' ? 'tab-active' : 'tab-item'} 
              onClick={() => setCurrentPage('offres')}
            >
              Nos offres
            </li>
            <li 
              className={currentPage === 'inscription' ? 'tab-active' : 'tab-item'} 
              onClick={() => setCurrentPage('inscription')}
            >
              Inscription
            </li>
            <li 
              className={currentPage === 'propos' ? 'tab-active' : 'tab-item'} 
              onClick={() => setCurrentPage('propos')}
            >
              À propos
            </li>
            
            {isLoggedIn ? (
              <li className="tab-item logout-btn" onClick={handleLogout}>
                Déconnexion
              </li>
            ) :(
              <li 
                className={currentPage === 'connexion' ? 'tab-active' : 'tab-item'} 
                onClick={() => setCurrentPage('connexion')}
              >
                Connexion
              </li>
            )}
          </ul>
        </nav>
        <div className="nav-logo">
        <img src="/ranokolo_font1.jpg" alt="logo ranokolo" class="logo-img" />
          <span className="logo-text">RANOKOLO</span>
        </div>
      </header>

      <main className="main-viewport">
        {currentPage === 'accueil' && <Accueil />}
        
        {currentPage === 'offres' && <Offres/>}

        {currentPage === 'connexion' && <Connexion onLogin={handleLogin} />}
        
        {currentPage === 'inscription' && <Inscription/>}
        {currentPage === 'propos' && <APropos/>}
      </main>

      <footer className="footer-fixe">
        © 2026 RANOKOLO — Ankadivato, Antananarivo
      </footer>
    </div>
  );
}
export default App;