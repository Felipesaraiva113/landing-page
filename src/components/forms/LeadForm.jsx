import { useLeadForm } from '@/hooks/useLeadForm'


export const LeadForm = ({ submitLabel = "Enviar", nameLabel = "Nome", emailLabel = "E-mail" }) => {
  const { fields, errors, status, handleSubmit, validate, setFields } = useLeadForm()

 return (
   <form onSubmit={handleSubmit} className="space-y-4" style={{marginTop: '10px'}}>
     <div>
        <label className="block text-navy-400 text-sm mb-1">{nameLabel}</label>
       <input
         value={fields.nome}
          onChange={(e) => {
            const value = e.target.value
            setFields((prev) => ({ ...prev, nome: value }))
            validate("nome", value)
          }}
         className="w-full rounded-bg border border-navy-700 px-3 py-2 text-white placeholder-slate-450 focus:outline-none focus:border-[#0000ff]"
         placeholder="Seu nome"
         aria-required="true"
         aria-invalid={!!errors.nome}
       />
       {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome}</p>}
     </div>


     <div>
        <label className="block text-navy-400 text-sm mb-1">{emailLabel}</label>
       <input
         value={fields.email}
          onChange={(e) => {
            const value = e.target.value
            setFields((prev) => ({ ...prev, email: value }))
            validate("email", value)
          }}
         type="email"
         className="w-full rounded-bg border border-navy-700 px-3 py-2 text-white placeholder-slate-450 focus:outline-none focus:border-[#0000ff]"
         placeholder="seu@email.com"
         aria-required="true"
         aria-invalid={!!errors.email}
       />
       {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
     </div>


      <button type="submit" disabled={status === "submitting"} className={`cursor-pointer  rounded-md py-2 font-medium transition-colors disabled:opacity-50 hover:border-gold-300 hover:text-gold-300 active:border-cyan-500 active:text-cyan-500${status === "success" ? " text-green-400 hover:text-green-400 active:text-green-300" : " text-white"}`} >
        {status === "submitting" ? "Enviando..." : status === "success" ? "Enviado com sucesso!" : submitLabel}
      </button>
   </form>
 )
}
