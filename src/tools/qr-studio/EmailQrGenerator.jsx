import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { QrWorkspace } from './QrWorkspace'
import { buildEmailPayload } from './qrPayloads'

export function EmailQrGenerator() {
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')

  const hasAnyInput = Boolean(email || subject || body)
  const result = buildEmailPayload({ email, subject, body })

  const handleReset = () => {
    setEmail('')
    setSubject('')
    setBody('')
  }

  return (
    <QrWorkspace
      payload={result.valid ? result.payload : ''}
      validationError={hasAnyInput && !result.valid ? result.error : ''}
      emptyTitle="Enter an email address"
      emptyDescription="Add a recipient email and optional subject or message."
      filename="email-qr.png"
      onReset={handleReset}
    >
      <div>
        <label
          htmlFor="email-address"
          className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
        >
          Email Address
        </label>
        <Input
          id="email-address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="hello@example.com"
        />
      </div>

      <div>
        <label
          htmlFor="email-subject"
          className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
        >
          Subject <span className="text-xs font-normal text-slate-400">(optional)</span>
        </label>
        <Input
          id="email-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Project inquiry"
        />
      </div>

      <div>
        <label
          htmlFor="email-body"
          className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
        >
          Message <span className="text-xs font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id="email-body"
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write an optional pre-filled message..."
          className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
        />
      </div>
    </QrWorkspace>
  )
}
