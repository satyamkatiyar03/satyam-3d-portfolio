import { useState, type FormEvent } from 'react'
import { profile } from '../data/content'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = profile.emailHref
    }
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name') ?? '')
    const email = String(f.get('email') ?? '')
    const subject = String(f.get('subject') ?? '')
    const message = String(f.get('message') ?? '')
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`
  }

  return (
    <section id="contact" className="section" data-chapter="6">
      <div className="wrap">
        <div className="glass contact-card reveal">
          <div className="contact-info">
            <span className="eyebrow">06 — Contact</span>
            <h2 className="display-lg">
              Got an idea? <span className="outline">Let’s team up.</span>
            </h2>
            <p className="lead">
              Tell me about the product, the automation, or the API. I reply on weekdays, 9am to 6pm IST.
            </p>

            <div className="contact-links">
              <a className="contact-link" href={profile.phoneHref} data-magnetic>
                <small>Call</small>
                <strong>{profile.phone}</strong>
              </a>
              <button type="button" className="contact-link" onClick={copyEmail} data-magnetic>
                <small>{copied ? 'Copied to clipboard' : 'Email · click to copy'}</small>
                <strong>{profile.email}</strong>
              </button>
              <a
                className="contact-link"
                href="https://wa.me/916388711107"
                target="_blank"
                rel="noreferrer"
                data-magnetic
              >
                <small>WhatsApp</small>
                <strong>Message on WhatsApp</strong>
              </a>
              <div className="contact-link is-static">
                <small>Based in</small>
                <strong>{profile.location}</strong>
              </div>
            </div>
          </div>

          <form className="form" onSubmit={onSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" required placeholder="Your name" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" required placeholder="Project or idea" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required placeholder="What should we build?" />
            </div>
            <button className="btn btn-primary" type="submit" data-magnetic>
              Send message
            </button>
            <p className="form-note">Opens your mail app with the message filled in.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
