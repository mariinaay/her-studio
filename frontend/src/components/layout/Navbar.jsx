import { Link } from 'react-router-dom'
import logo from '../../assets/img/logo2.jpg'
import { useAuth } from '../../context/AuthContext'

function Navbar() {
  const { user, isLoggedIn, logout } = useAuth()

  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Logo" />
        </Link>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About me</Link>

        <div className="dropdown">
          <span className="dropdown-trigger">Products</span>
          <div className="dropdown-menu">
            <Link to="/produits/boucle">Cheveux bouclés</Link>
            <Link to="/produits/lisse">Cheveux lisses</Link>
            <Link to="/produits/mixte">Cheveux mixtes</Link>
            <Link to="/produits/sec">Cheveux secs</Link>
          </div>
        </div>

        <Link to="/panier">Panier</Link>
        <Link to="/contact">Contact</Link>

        {user?.role === 'admin' && (
          <Link to="/admin">Dashboard</Link>
        )}
      </nav>

      <div className="nav-buttons">
        {isLoggedIn ? (
          <div className="auth-logged-in">
            <div className="user-avatar-container">
             <Link to="/mon-compte" style={{ textDecoration: 'none' }}>
  <div className="user-bitmoji">
    {user.firstName ? user.firstName.charAt(0).toUpperCase() : '?'}
  </div>
</Link>
              <div className="user-profile-dropdown">
                <div className="dropdown-user-info">
                  <p className="dropdown-user-name">{user.firstName} {user.lastName}</p>
                  <p className="dropdown-user-email">{user.email}</p>
                </div>
                <hr className="dropdown-divider" />
                <Link to="/mon-compte" className="dropdown-link"><i className="fa-regular fa-user"></i> Mon Profil</Link>
                <Link to="/panier" className="dropdown-link"><i className="fa-solid fa-basket-shopping"></i> Mon Panier</Link>
                
                <button
                  onClick={logout}
                  className="dropdown-link logout"
                  style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
                >
                  <i className="fa-solid fa-arrow-right-from-bracket"></i> Déconnexion
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <Link to="/connexion"><button className="btn-signin">Sign in</button></Link>
            <Link to="/inscription"><button className="btn-register">Sign Up</button></Link>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar