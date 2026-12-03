import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../features/auth/hooks/useAuth'
import '../style/app-header.scss'

const AppHeader = () => {
    const { user, handleLogout } = useAuth()
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const [ logoutError, setLogoutError ] = useState('')
    const [ isLoggingOut, setIsLoggingOut ] = useState(false)

    const onLogout = async () => {
        setLogoutError('')
        setIsLoggingOut(true)
        try {
            await handleLogout()
            navigate('/login', { replace: true })
        } catch (error) {
            setLogoutError(error.response?.data?.message || 'Unable to log out. Please try again.')
        } finally {
            setIsLoggingOut(false)
        }
    }

    return (
        <header className='app-header'>
            <div className='app-header__inner'>
                <Link className='app-header__brand' to='/'>
                    <span className='app-header__brand-mark' aria-hidden='true'>AI</span>
                    <span>Interview Prep</span>
                </Link>
                <div className='app-header__actions'>
                    <Link
                        className={`app-header__reports ${pathname === '/reports' ? 'app-header__reports--active' : ''}`}
                        to='/reports'
                        aria-current={pathname === '/reports' ? 'page' : undefined}
                    >
                        View Reports
                    </Link>
                    {user?.username && (
                        <div className='app-header__user'>
                            <span className='app-header__avatar' aria-hidden='true'>
                                {user.username.charAt(0).toUpperCase()}
                            </span>
                            <span className='app-header__username'>{user.username}</span>
                        </div>
                    )}
                    <button className='app-header__logout' onClick={onLogout} disabled={isLoggingOut}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        <span>Log out</span>
                    </button>
                </div>
            </div>
            {logoutError && <p className='app-header__error' role='alert'>{logoutError}</p>}
        </header>
    )
}

export default AppHeader
