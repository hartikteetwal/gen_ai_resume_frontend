import React,{useState} from 'react'
import { useNavigate, Link, Navigate } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import LoadingScreen from '../../../components/LoadingScreen'

const Login = () => {

    const { user, loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ authError, setAuthError ] = useState("")
    const [ isSubmitting, setIsSubmitting ] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setAuthError("")
        setIsSubmitting(true)
        try {
            await handleLogin({email,password})
            navigate('/', { replace: true })
        } catch (error) {
            setAuthError(error.response?.data?.message || "Unable to log in. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    if(loading){
        return <LoadingScreen title='Checking your session' detail='Getting your interview workspace ready.' />
    }

    if (user) {
        return <Navigate to="/" replace />
    }


    return (
        <main className='auth-page'>
            <div className='auth-shell'>
                <aside className='auth-showcase'>
                    <Link className='auth-brand' to='/'>
                        <span className='auth-brand__mark'>AI</span>
                        <span>Interview Prep</span>
                    </Link>
                    <div className='auth-showcase__content'>
                        <span className='auth-eyebrow'>YOUR NEXT CHAPTER STARTS HERE</span>
                        <h2>Walk into your next interview <span>ready.</span></h2>
                        <p>Turn your experience into a clear plan, thoughtful answers, and confidence that shows.</p>
                    </div>
                    <div className='auth-proof-card'>
                        <span className='auth-proof-card__icon' aria-hidden='true'>✦</span>
                        <div>
                            <strong>Preparation, personalized</strong>
                            <p>Practice built around your role and experience.</p>
                        </div>
                    </div>
                    <p className='auth-showcase__footer'>A more confident interview starts with a plan.</p>
                </aside>

                <section className='auth-panel'>
                    <div className='auth-form-container'>
                        <span className='auth-eyebrow'>WELCOME BACK</span>
                        <h1>Sign in to your account</h1>
                        <p className='auth-subtitle'>Pick up where your preparation left off.</p>

                        <form onSubmit={handleSubmit}>
                            {authError && <p role='alert' className='auth-error'>{authError}</p>}
                            <div className='input-group'>
                                <label htmlFor='email'>Email address</label>
                                <input
                                    onChange={(e) => setEmail(e.target.value)}
                                    type='email'
                                    id='email'
                                    name='email'
                                    placeholder='you@example.com'
                                    autoComplete='email'
                                    required
                                />
                            </div>
                            <div className='input-group'>
                                <label htmlFor='password'>Password</label>
                                <input
                                    onChange={(e) => setPassword(e.target.value)}
                                    type='password'
                                    id='password'
                                    name='password'
                                    placeholder='Enter your password'
                                    autoComplete='current-password'
                                    required
                                />
                            </div>
                            <button className='auth-submit' disabled={isSubmitting}>
                                <span>{isSubmitting ? 'Signing in...' : 'Sign in'}</span>
                                {isSubmitting && <span className='auth-submit__spinner' aria-hidden='true' />}
                                {!isSubmitting && <span aria-hidden='true'>→</span>}
                            </button>
                        </form>

                        <p className='auth-switch'>
                            New to Interview Prep? <Link to='/register'>Create an account</Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Login