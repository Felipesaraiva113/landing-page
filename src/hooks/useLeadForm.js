import { useState } from "react"


export const useLeadForm = () => {
  const [fields, setFields] = useState({ nome: "", email: "" })
  const [errors, setErrors] = useState({ nome: "", email: "" })
  const [status, setStatus] = useState("idle")


  const validate = (name, valueOverride) => {
    if (name === "nome") {
      const value = valueOverride !== undefined ? valueOverride : fields.nome
      if (value.trim().length < 2) {
        setErrors((prev) => ({ ...prev, nome: "Nome deve ter pelo menos 2 caracteres" }))
        return "Nome deve ter pelo menos 2 caracteres"
      }
      setErrors((prev) => ({ ...prev, nome: "" }))
      return ""
    }
    if (name === "email") {
      const value = valueOverride !== undefined ? valueOverride : fields.email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value.trim())) {
        setErrors((prev) => ({ ...prev, email: "E-mail inválido" }))
        return "E-mail inválido"
      }
      setErrors((prev) => ({ ...prev, email: "" }))
      return ""
    }
    return ""
  }


  const handleSubmit = (e) => {
    e.preventDefault()
    if (status === "submitting" || status === "success") return
    const nomeError = fields.nome.trim().length < 2 ? "Nome deve ter pelo menos 2 caracteres" : ""
    const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) ? "" : "E-mail inválido"
    setErrors({ nome: nomeError, email: emailError })
    if (nomeError || emailError) return
    setStatus("submitting")
    setTimeout(() => {
      setStatus("success")
      setFields({ nome: "", email: "" })
      setTimeout(() => {
        setStatus("idle")
      }, 1000)
    }, 800)
  }


  return {
    fields,
    errors,
    status,
    handleSubmit,
    validate,
    setFields,
    setErrors,
  }
}
