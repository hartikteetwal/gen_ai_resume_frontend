import React from 'react'
import { Link } from 'react-router'
import { useInterview } from '../hooks/useInterview.js'
import AppHeader from '../../../components/AppHeader'
import '../style/reports.scss'

const Reports = () => {
    const { loading, reports, error } = useInterview()

    const totalQuestions = reports.reduce((total, report) => total + (report.questionCount || 0), 0)
    const averageMatchScore = reports.length
        ? Math.round(reports.reduce((total, report) => total + (report.matchScore || 0), 0) / reports.length)
        : 0

    return (
        <div className='reports-page'>
            <AppHeader />

            <main className='reports-content'>
                <div className='reports-heading'>
                    <div>
                        <span className='reports-heading__eyebrow'>YOUR PROGRESS</span>
                        <h1>My Interview Reports</h1>
                        <p>Manage and review your personalized interview preparation plans.</p>
                    </div>
                    <Link className='reports-create-button' to='/'>
                        <span aria-hidden='true'>+</span>
                        Create New Report
                    </Link>
                </div>

                {loading ? (
                    <section className='reports-grid reports-grid--loading' aria-label='Loading reports' aria-busy='true'>
                        {[1, 2, 3].map(item => (
                            <div className='report-skeleton' key={item}>
                                <span className='report-skeleton__title' />
                                <span className='report-skeleton__eyebrow' />
                                <span className='report-skeleton__metric' />
                                <span className='report-skeleton__metric' />
                                <span className='report-skeleton__footer' />
                            </div>
                        ))}
                    </section>
                ) : error ? (
                    <section className='reports-empty reports-empty--error' role='alert'>
                        <h2>Couldn't load your reports</h2>
                        <p>{error.response?.data?.message || 'Please check your connection and try again.'}</p>
                    </section>
                ) : reports.length > 0 ? (
                    <section className='reports-grid' aria-label='Interview reports'>
                        {reports.map(report => (
                            <Link
                                key={report._id}
                                className='report-card'
                                to={`/interview/${report._id}`}
                            >
                                <div className='report-card__heading'>
                                    <h2>{report.title || 'Untitled Interview Report'}</h2>
                                    <span className='report-card__action'>View Report <span aria-hidden='true'>›</span></span>
                                </div>
                                <span className='report-card__eyebrow'>INTERVIEW PREPARATION</span>

                                <div className='report-card__metrics'>
                                    <div className='report-metric'>
                                        <span className='report-metric__icon report-metric__icon--score' aria-hidden='true'>◎</span>
                                        <span className='report-metric__details'>
                                            <span className='report-metric__label'>Match Score</span>
                                            <strong>{report.matchScore ?? 0}%</strong>
                                        </span>
                                    </div>
                                    <div className='report-metric'>
                                        <span className='report-metric__icon report-metric__icon--questions' aria-hidden='true'>✦</span>
                                        <span className='report-metric__details'>
                                            <span className='report-metric__label'>Questions</span>
                                            <strong>{report.questionCount ?? 0}</strong>
                                        </span>
                                    </div>
                                </div>

                                <div className='report-card__footer'>
                                    <span className='report-card__date'>
                                        <span aria-hidden='true'>◷</span>
                                        {new Date(report.createdAt).toLocaleDateString(undefined, {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </section>
                ) : (
                    <section className='reports-empty'>
                        <span className='reports-empty__icon' aria-hidden='true'>✦</span>
                        <h2>No reports yet</h2>
                        <p>Create an interview plan and it will appear here.</p>
                        <Link className='reports-create-button' to='/'>Create Your First Report</Link>
                    </section>
                )}

                {!loading && <section className='reports-summary' aria-label='Report summary'>
                    <article className='reports-summary__card'>
                        <span>Total Reports</span>
                        <strong>{reports.length}</strong>
                    </article>
                    <article className='reports-summary__card'>
                        <span>Average Match Score</span>
                        <strong>{averageMatchScore}%</strong>
                    </article>
                    <article className='reports-summary__card'>
                        <span>Total Questions</span>
                        <strong>{totalQuestions}</strong>
                    </article>
                </section>}
            </main>
        </div>
    )
}

export default Reports
