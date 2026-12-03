import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import LoadingScreen from '../../../components/LoadingScreen'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ authError, setAuthError ] = useState("")
    const [ isSubmitting, setIsSubmitting ] = useState(false)

    const {loading,handleRegister} = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setAuthError("")
        setIsSubmitting(true)
        try {
            await handleRegister({username,email,password})
            navigate("/", { replace: true })
        } catch (error) {
            setAuthError(error.response?.data?.message || "Unable to register. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    if(loading){
        return <LoadingScreen title='Checking your session' detail='Getting your interview workspace ready.' />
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
                        <span className='auth-eyebrow'>MAKE EVERY ANSWER COUNT</span>
                        <h2>Your experience deserves to <span>shine.</span></h2>
                        <p>Build a focused interview roadmap and get ready to tell your story with confidence.</p>
                    </div>
                    <div className='auth-proof-card'>
                        <span className='auth-proof-card__icon' aria-hidden='true'>✦</span>
                        <div>
                            <strong>Start with your strengths</strong>
                            <p>Get a preparation plan tailored to your goals.</p>
                        </div>
                    </div>
                    <p className='auth-showcase__footer'>Your next opportunity is worth preparing for.</p>
                </aside>

                <section className='auth-panel'>
                    <div className='auth-form-container'>
                        <span className='auth-eyebrow'>GET STARTED</span>
                        <h1>Create your account</h1>
                        <p className='auth-subtitle'>Set up your space and start preparing for what's next.</p>

                        <form onSubmit={handleSubmit}>
                            {authError && <p role='alert' className='auth-error'>{authError}</p>}
                            <div className='input-group'>
                                <label htmlFor='username'>Full name</label>
                                <input
                                    onChange={(e) => setUsername(e.target.value)}
                                    type='text'
                                    id='username'
                                    name='username'
                                    placeholder='Your name'
                                    autoComplete='name'
                                    required
                                />
                            </div>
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
                                    placeholder='Create a password'
                                    autoComplete='new-password'
                                    required
                                />
                            </div>
                            <button className='auth-submit' disabled={isSubmitting}>
                                <span>{isSubmitting ? 'Creating account...' : 'Create account'}</span>
                                {isSubmitting && <span className='auth-submit__spinner' aria-hidden='true' />}
                                {!isSubmitting && <span aria-hidden='true'>→</span>}
                            </button>
                        </form>

                        <p className='auth-switch'>
                            Already have an account? <Link to='/login'>Sign in</Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    )
}

export default Register