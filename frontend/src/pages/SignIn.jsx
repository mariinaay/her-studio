import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function SignIn() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await login({ email, password })
      navigate('/mon-compte')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="login-wrapper">
      <main className="login-card">
        <h1 className="login-title">Connexion</h1>
        <p className="login-subtitle">Accédez à votre compte pour explorer et gérer vos commandes.</p>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleSubmit} className="login-form">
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

          <button type="submit" className="btn-login-submit">Connexion</button>
        </form>

        <p className="signup-redirect">Vous n'avez pas de compte? <Link to="/inscription">Inscription</Link></p>
      </main>
    </div>
  )
}

export default SignIn