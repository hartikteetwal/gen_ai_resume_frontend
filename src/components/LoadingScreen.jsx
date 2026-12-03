import React from 'react'
import '../style/loading.scss'

const LoadingScreen = ({
    title = 'Getting things ready',
    detail = 'Preparing your interview workspace.',
    mode = 'page'
}) => (
    <div className={`app-loading app-loading--${mode}`} role='status' aria-live='polite'>
        <div className='app-loading__card'>
            <div className='app-loading__brand'>
                <span className='app-loading__brand-mark'>AI</span>
                <span>Interview Prep</span>
            </div>
            <div className='app-loading__indicator' aria-hidden='true'>
                <span />
            </div>
            <div className='app-loading__copy'>
                <h1>{title}</h1>
                <p>{detail}</p>
            </div>
            <div className='app-loading__track' aria-hidden='true'>
                <span />
            </div>
        </div>
    </div>
)

export default LoadingScreen
