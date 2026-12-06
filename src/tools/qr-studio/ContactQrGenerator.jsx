import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { QrWorkspace } from './QrWorkspace'
import { buildVCardPayload } from './qrPayloads'

export function ContactQrGenerator() {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [website, setWebsite] = useState('')

  const hasAnyInput = Boolean(fullName || phone || email || organization || website)
  const result = buildVCardPayload({
    fullName,
    phone,
    email,
    organization,
    website,
  })

  const handleReset = () => {
    setFullName('')
    setPhone('')
    setEmail('')
    setOrganization('')
    setWebsite('')
  }

  return (
    <QrWorkspace
      payload={result.valid ? result.payload : ''}
      validationError={hasAnyInput && !result.valid ? result.error : ''}
      emptyTitle="Enter contact details"
      emptyDescription="Provide a full name and at least a phone number or email address."
      filename="contact-qr.png"
      onReset={handleReset}
    >
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
        >
          Full Name
        </label>
        <Input
          id="contact-name"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Jane Doe"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Phone Number
          </label>
          <Input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 555 010 9988"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Email
          </label>
          <Input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@example.com"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-org"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Organisation <span className="text-xs font-normal text-slate-400">(optional)</span>
          </label>
          <Input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Acme Studio"
          />
        </div>

        <div>
          <label
            htmlFor="contact-website"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Website <span className="text-xs font-normal text-slate-400">(optional)</span>
          </label>
          <Input
            id="contact-website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://example.com"
          />
        </div>
      </div>
    </QrWorkspace>
  )
}
