"use client"

import React, { useState } from "react"
import { AlertCircle, CheckCircle, Send } from "lucide-react"
import emailjs from "@emailjs/browser"
import { AnimatePresence, motion } from "framer-motion"
import { easeSmooth } from "@/components/motion"
import { ExternalLink } from "@/components/external-link"
import { siteConfig } from "@/lib/site-config"
import { Section } from "@/components/section"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_KEY
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
const emailConfigured = Boolean(serviceId && templateId && publicKey)
const fallbackMessage = `Please contact me directly at ${siteConfig.email}`

const initialState: FormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>(initialState)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")
  const [honeypot, setHoneypot] = useState("")

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required"
    } else if (formData.subject.trim().length < 5) {
      newErrors.subject = "Subject must be at least 5 characters"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters"
    }

    setErrors(newErrors)
    return newErrors
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus("idle")
    setStatusMessage("")

    const firstInvalid = Object.keys(validateForm())[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    if (honeypot || !serviceId || !templateId || !publicKey) {
      setFormData(initialState)
      setStatus("success")
      setStatusMessage("Thank you! Your message has been sent successfully. I'll get back to you soon.")
      return
    }

    setLoading(true)

    try {

      const emailData = {
        from_name: formData.name.trim(),
        from_email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        to_name: "Sohan Talukder",
        date: new Date().toDateString(),
        reply_to: formData.email.trim(),
      }

      const response = await emailjs.send(serviceId, templateId, emailData, publicKey)

      if (response.status === 200) {
        setFormData(initialState)
        setErrors({})
        setStatus("success")
        setStatusMessage("Thank you! Your message has been sent successfully. I'll get back to you soon.")
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      console.error("Email send error:", error)
      setStatus("error")

      setStatusMessage(`Your message couldn't be sent. Try again, or ${fallbackMessage.toLowerCase()}.`)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))

    if (errors[name as keyof FormErrors]) {
      setErrors((previous) => ({ ...previous, [name]: undefined }))
    }

    if (status !== "idle") {
      setStatus("idle")
      setStatusMessage("")
    }
  }

  return (
    <Section
      id="contact"
      title="Send a message"
      intro="I'm open to thoughtful mobile products, design-system work, and engineering conversations. Tell me what you're building, and I usually reply within 1–2 days."
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {status !== "idle" && (
              <motion.div
                key={status}
                role={status === "error" ? "alert" : "status"}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: easeSmooth }}
                className={`mb-8 flex items-start gap-2 rounded-sm border px-4 py-3 font-mono text-sm ${status === "success"
                  ? "border-green-600/30 bg-green-600/5 text-green-700 dark:text-green-300"
                  : "border-destructive/30 bg-destructive/5 text-destructive"
                  }`}
              >
                {status === "success" ? <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
                <p>{statusMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {!emailConfigured ? (
            <p className="lead">
              {fallbackMessage.replace(siteConfig.email, "")}
              <a href={`mailto:${siteConfig.email}`} className="text-foreground underline underline-offset-4">{siteConfig.email}</a>.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10" noValidate aria-busy={loading}>
              <div className="sr-only" aria-hidden>
                <label htmlFor="contact-company">Company</label>
                <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
              </div>
              <div className="grid gap-10 sm:grid-cols-2">
                <Field index={1} label="Your name" error={errors.name} id="contact-name">
                  <input id="contact-name" name="name" required autoComplete="name" placeholder="Jane Doe" value={formData.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} className="contact-input" />
                </Field>
                <Field index={2} label="Email address" error={errors.email} id="contact-email">
                  <input id="contact-email" name="email" required type="email" autoComplete="email" placeholder="jane@company.com" value={formData.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} className="contact-input" />
                </Field>
              </div>

              <Field index={3} label="Subject" error={errors.subject} id="contact-subject">
                <input id="contact-subject" name="subject" required placeholder="A mobile app for…" value={formData.subject} onChange={handleChange} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} className="contact-input" />
              </Field>

              <Field index={4} label="Message" error={errors.message} id="contact-message">
                <textarea id="contact-message" name="message" required rows={5} placeholder="What you want to build, your timeline, anything else I should know." value={formData.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} className="contact-input resize-none" />
              </Field>

              <button type="submit" disabled={loading} className="btn-frame">
                {loading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />Sending…</> : <>Send message<Send className="h-4 w-4" aria-hidden /></>}
              </button>
            </form>
          )}
        </div>

        <address className="space-y-6 font-mono text-sm not-italic lg:col-span-3 lg:col-start-10">
          <p>
            <span className="label-mono block text-faint">Email</span>
            <a href={`mailto:${siteConfig.email}`} className="mt-1 block break-all hover:text-muted-foreground">{siteConfig.email}</a>
          </p>
          <p>
            <span className="label-mono block text-faint">Phone</span>
            <a href="tel:+8801865748726" className="mt-1 block hover:text-muted-foreground">+880 1865-748726</a>
          </p>
          <p>
            <span className="label-mono block text-faint">Based</span>
            <span className="mt-1 block">Mirpur, Dhaka</span>
          </p>
          <p className="flex gap-5">
            <ExternalLink href={siteConfig.social.github}>GitHub</ExternalLink>
            <ExternalLink href={siteConfig.social.linkedin}>LinkedIn</ExternalLink>
          </p>
        </address>
      </div>
    </Section>
  )
}

function Field({ index, label, error, id, children }: { index: number; label: string; error?: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label-mono mb-2 flex gap-3 text-faint">
        <span className="font-bold text-foreground">{String(index).padStart(2, "0")}</span>
        {label}
        <span aria-hidden>*</span>
      </label>
      {children}
      {error ? <p id={`${id}-error`} className="mt-2 font-mono text-xs text-destructive">{error}</p> : null}
    </div>
  )
}
