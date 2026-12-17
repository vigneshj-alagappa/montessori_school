import { useState } from 'react'
import { classes, INFO } from '../data'
import { Icon } from './Icon'

const q = encodeURIComponent

/* Ways to send the enquiry: Gmail (addressed to the school) or WhatsApp (to the school's number) */
const sendLinks = ({ subject, body, whatsapp }) => [
  ['Gmail', 'mail', `https://mail.google.com/mail/?view=cm&fs=1&to=${q(INFO.email)}&su=${q(subject)}&body=${q(body)}`],
  ['WhatsApp', 'whatsapp', `${INFO.whatsappHref}?text=${q(whatsapp)}`]
]

// Emoji shown before each line of the WhatsApp message
const EMOJI = { father: '👨', mother: '👩', guardian: '🧑' }

/* The enquiry as a WhatsApp message: *text* shows in bold in WhatsApp, empty fields are left out */
const whatsappText = ({ names, phone, cls, note }) => [
  '🏫 *Admission Enquiry – Alagappa Montessori School*',
  '',
  'Hello, I would like to know about admission for my child.',
  '',
  ...names.map(([key, label, value]) => `${EMOJI[key]} *${label}:* ${value}`),
  `📞 *Phone number:* ${phone}`,
  `🎒 *Class of interest:* ${cls || 'Not specified'}`,
  ...(note ? ['', '💬 *Message:*', note] : []),
  '',
  'Kindly share the admission details. Thank you! 🙏'
].join('\n')

// Class chosen on a home page class card (?class=LKG), if any
const chosenClass = () => {
  const c = typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('class')
  return classes.some(([name]) => name === c) ? c : ''
}

// Name fields: form field name, label, and whether it must be filled in
const NAME_FIELDS = [['father', "Father's name", true], ['mother', "Mother's name", true], ['guardian', "Guardian's name", false]]

/* Prepares the parent's enquiry as an email addressed to the school */
export function EnquiryForm() {
  const [message, setMessage] = useState(null)
  const [copied, setCopied] = useState(false)

  const prepare = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const names = NAME_FIELDS.map(([key, label]) => [key, label, form.get(key).trim()]).filter(([, , value]) => value)
    const name = form.get('father').trim()
    const phone = form.get('phone').trim()
    const cls = form.get('class')
    const note = form.get('message').trim()
    const body = [
      ...names.map(([, label, value]) => `${label}: ${value}`),
      `Phone number: ${phone}`,
      `Class of interest: ${cls || 'Not specified'}`,
      '',
      note
    ].join('\n')
    const ready = { subject: `School enquiry from ${name}`, body, whatsapp: whatsappText({ names, phone, cls, note }) }
    // Open the app of the button pressed (Gmail or WhatsApp) with the message filled in
    const app = e.nativeEvent.submitter?.value
    const link = sendLinks(ready).find(([label]) => label === app)
    if (link) window.open(link[2], '_blank', 'noopener')
    setCopied(false)
    setMessage({ ...ready, app })
  }

  const fullText = () => `To: ${INFO.email}\nSubject: ${message.subject}\n\n${message.body}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullText())
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  if (message) {
    return (
      <div className="info tint-butter" role="status">
        <h3>Send your enquiry</h3>
        <p>{message.app ? `${message.app} has opened with your message. Press Send there. If it did not open, use a button below.` : 'Your message is ready. Send it by Gmail or WhatsApp, then press Send in the app that opens.'}</p>
        <div className="send-options">
          {sendLinks(message).map(([label, icon, href]) => (
            <a key={label} className="btn-outline" href={href} target="_blank" rel="noopener noreferrer">
              <Icon name={icon} size={18} /> {label}
            </a>
          ))}
          <button type="button" className="btn-outline" onClick={copy}>
            <Icon name="copy" size={18} /> {copied ? 'Copied' : 'Copy message'}
          </button>
        </div>
        <p>Or call <a href={INFO.phoneHref}>{INFO.phone}</a>, or write to <a href={`mailto:${INFO.email}`}>{INFO.email}</a>.</p>
        <button type="button" className="btn" onClick={() => setMessage(null)}>Back to the form</button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={prepare}>
      {NAME_FIELDS.map(([key, label, required]) => (
        <label key={key}>{required ? label : <span>{label} <small className="optional">(optional)</small></span>}
          <input name={key} required={required} pattern=".*\S.*" title="Please enter a name" autoComplete="off" />
        </label>
      ))}
      <label>Phone number
        <input required type="tel" name="phone" autoComplete="tel" />
      </label>
      <label>Class of interest
        <select name="class" defaultValue={chosenClass()}>
          <option value="">Select a class</option>
          {classes.map(([c]) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Your message
        <textarea rows="4" name="message" />
      </label>
      <div className="form-send">
        <button className="btn" name="app" value="Gmail"><Icon name="mail" size={20} /> Gmail</button>
        <button className="btn btn-whatsapp" name="app" value="WhatsApp"><Icon name="whatsapp" size={20} /> WhatsApp</button>
      </div>
    </form>
  )
}
