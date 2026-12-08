import { useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL ?? ''
const configuredTimeout = Number(import.meta.env.VITE_API_TIMEOUT_MS)
const REQUEST_TIMEOUT_MS =
  Number.isFinite(configuredTimeout) && configuredTimeout > 0 ? configuredTimeout : 45000

const nameError = (value) =>
  value.trim().length < 2 ? 'Nome deve ter pelo menos 2 caracteres' : ''

const emailError = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'E-mail inválido'

export const useLeadForm = () => {
  const [fields, setFields] = useState({ nome: '', email: '' })
  const [errors, setErrors] = useState({ nome: '', email: '' })
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = (name, valueOverride) => {
    if (status === 'error') {
      setStatus('idle')
      setErrorMessage('')
    }

    if (name === 'nome') {
      const value = valueOverride !== undefined ? valueOverride : fields.nome
      const message = nameError(value)
      setErrors((prev) => ({ ...prev, nome: message }))
      return message
    }

    if (name === 'email') {
      const value = valueOverride !== undefined ? valueOverride : fields.email
      const message = emailError(value)
      setErrors((prev) => ({ ...prev, email: message }))
      return message
    }

    return ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'submitting' || status === 'success') return

    const nextNameError = nameError(fields.nome)
    const nextEmailError = emailError(fields.email)
    setErrors({ nome: nextNameError, email: nextEmailError })

    if (nextNameError || nextEmailError) return

    setStatus('submitting')
    setErrorMessage('')

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(`${API_BASE}/api/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: fields.nome.trim(),
          email: fields.email.trim(),
        }),
        signal: controller.signal,
      })

      if (response.status === 201) {
        setStatus('success')
        setFields({ nome: '', email: '' })
        setTimeout(() => setStatus('idle'), 4000)
        return
      }

      if (response.status === 409) {
        setStatus('error')
        setErrorMessage('Este e-mail já está cadastrado.')
        return
      }

      if (response.status === 429) {
        setStatus('error')
        setErrorMessage('Muitas tentativas. Aguarde um instante e tente novamente.')
        return
      }

      if (response.status === 503) {
        setStatus('error')
        setErrorMessage('Serviço temporariamente indisponível. Tente novamente.')
        return
      }

      if (response.status === 422) {
        setStatus('error')
        setErrorMessage('Verifique os dados informados.')
        return
      }

      setStatus('error')
      setErrorMessage('Não foi possível concluir o cadastro. Tente novamente.')
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error.name === 'AbortError'
          ? 'O envio demorou demais. Tente novamente.'
          : 'Não foi possível conectar ao servidor. Tente novamente.',
      )
    } finally {
      clearTimeout(timeout)
    }
  }

  return {
    fields,
    errors,
    status,
    errorMessage,
    handleSubmit,
    validate,
    setFields,
    setErrors,
  }
}
