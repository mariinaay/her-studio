import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function SignUp() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }
    const [firstName, ...rest] = fullname.split(' ')
    try {
      await signup({ firstName: firstName || fullname, lastName: rest.join(' '), email, password })
      navigate('/mon-compte')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="register-wrapper">
      <main className="login-card">
        <h1 className="login-title">Créer un Compte</h1>
        <p className="login-subtitle">Inscrivez-vous pour accéder aux collections exclusives et gérer vos commandes.</p>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="fullname">Nom Complet</label>
            <input
              type="text"
              id="fullname"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm-password">Confirmer le Mot de passe</label>
            <input
              type="password"
              id="confirm-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="********"
              required
            />
          </div>

          <button type="submit" className="btn-login-submit">Inscription</button>
        </form>

        <p className="signup-redirect">Vous avez déjà un compte? <Link to="/connexion">Connexion</Link></p>
      </main>
    </div>
  )
}

export default SignUp