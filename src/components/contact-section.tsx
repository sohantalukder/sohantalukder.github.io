"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, CheckCircle, Send } from "lucide-react"
import emailjs from "@emailjs/browser"
import { AnimatePresence, motion } from "framer-motion"
import { easeSmooth, Magnetic } from "@/components/motion"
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
      label="Contact"
      title="Have a useful product in mind?"
      intro="I'm open to thoughtful mobile products, design-system work, and engineering conversations. Tell me what you're building."
    >
        <div className="grid gap-12 md:grid-cols-9 md:gap-6">
          <address className="flex flex-col items-start gap-1 text-sm not-italic md:col-span-3">
            <a href={`mailto:${siteConfig.email}`} className="ember-link break-all">{siteConfig.email}</a>
            <a href="tel:+8801865748726" className="ember-link">+880 1865-748726</a>
            <p className="flex min-h-11 items-center text-muted-foreground">Mirpur, Dhaka</p>
            <div className="mt-4 flex gap-5">
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="ember-link">GitHub</a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="ember-link">LinkedIn</a>
            </div>
          </address>

          <div className="md:col-span-6">
            <div className="mb-8 flex items-baseline justify-between gap-4 border-t border-border pt-4">
              <h3 className="text-2xl font-medium italic tracking-[-0.03em]">Send a message</h3>
              <span className="text-xs text-muted-foreground">Usually replies within 1–2 days</span>
            </div>

            <AnimatePresence mode="wait">
              {status !== "idle" && (
                <motion.div
                  key={status}
                  role={status === "error" ? "alert" : "status"}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: easeSmooth }}
                  className={`mb-7 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${status === "success"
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
              <p className="text-muted-foreground">
                {fallbackMessage.replace(siteConfig.email, "")}
                <a href={`mailto:${siteConfig.email}`} className="ember-link inline text-foreground">{siteConfig.email}</a>.
              </p>
            ) : (
            <form onSubmit={handleSubmit} className="space-y-7" noValidate aria-busy={loading}>
              <div className="sr-only" aria-hidden>
                <label htmlFor="contact-company">Company</label>
                <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <Field label="Name" error={errors.name} id="contact-name">
                  <Input id="contact-name" name="name" required autoComplete="name" value={formData.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} className="contact-input" />
                </Field>
                <Field label="Email" error={errors.email} id="contact-email">
                  <Input id="contact-email" name="email" required type="email" autoComplete="email" value={formData.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} className="contact-input" />
                </Field>
              </div>

              <Field label="Subject" error={errors.subject} id="contact-subject">
                <Input id="contact-subject" name="subject" required value={formData.subject} onChange={handleChange} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} className="contact-input" />
              </Field>

              <Field label="Message" error={errors.message} id="contact-message">
                <Textarea id="contact-message" name="message" required rows={6} value={formData.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} className="contact-input resize-none" />
              </Field>

              <Magnetic>
              <Button type="submit" size="lg" disabled={loading} className="min-w-36">
                {loading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />Sending…</> : <><Send className="h-4 w-4" aria-hidden />Send message</>}
              </Button>
              </Magnetic>
            </form>
            )}
          </div>
        </div>
    </Section>
  )
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label} <span aria-hidden>*</span></label>
      {children}
      {error ? <p id={`${id}-error`} className="mt-2 text-xs text-destructive">{error}</p> : null}
    </div>
  )
}
