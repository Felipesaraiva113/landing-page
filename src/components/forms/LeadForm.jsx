import { useId } from 'react'
import { useLeadForm } from '@/hooks/useLeadForm'
import { Button } from '@/components/ui/Button'
import { CheckCircleIcon } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

const inputStyles =
  'w-full rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20'

export const LeadForm = ({
  submitLabel = 'Enviar',
  nameLabel = 'Nome',
  emailLabel = 'E-mail',
}) => {
  const { fields, errors, status, errorMessage, handleSubmit, validate, setFields } = useLeadForm()
  const uid = useId()
  const nameId = `${uid}-nome`
  const emailId = `${uid}-email`
  const success = status === 'success'

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor={nameId} className="mb-2 block text-sm font-medium text-slate-300">
          {nameLabel}
        </label>
        <input
          id={nameId}
          value={fields.nome}
          onChange={(event) => {
            const value = event.target.value
            setFields((prev) => ({ ...prev, nome: value }))
            validate('nome', value)
          }}
          className={cn(inputStyles, errors.nome && 'border-red-400/70 focus:border-red-400')}
          placeholder="Seu nome"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!errors.nome}
          aria-describedby={errors.nome ? `${nameId}-error` : undefined}
        />
        {errors.nome && (
          <p id={`${nameId}-error`} className="mt-2 text-xs text-red-400" aria-live="polite">
            {errors.nome}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={emailId} className="mb-2 block text-sm font-medium text-slate-300">
          {emailLabel}
        </label>
        <input
          id={emailId}
          type="email"
          value={fields.email}
          onChange={(event) => {
            const value = event.target.value
            setFields((prev) => ({ ...prev, email: value }))
            validate('email', value)
          }}
          className={cn(inputStyles, errors.email && 'border-red-400/70 focus:border-red-400')}
          placeholder="seu@email.com"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${emailId}-error` : undefined}
        />
        {errors.email && (
          <p id={`${emailId}-error`} className="mt-2 text-xs text-red-400" aria-live="polite">
            {errors.email}
          </p>
        )}
      </div>

      {status === 'error' && errorMessage && (
        <p role="alert" className="text-sm text-red-400">
          {errorMessage}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={status === 'submitting'}>
        {status === 'submitting'
          ? 'Enviando...'
          : success
            ? 'Enviado com sucesso!'
            : submitLabel}
      </Button>

      <p role="status" aria-live="polite" className="min-h-5">
        {success && (
          <span className="flex items-center justify-center gap-2 text-sm text-gold-300">
            <CheckCircleIcon className="h-4 w-4" />
            Inscrição recebida! Verifique seu e-mail.
          </span>
        )}
      </p>
    </form>
  )
}
