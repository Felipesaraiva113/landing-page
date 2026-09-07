export const Logo = () => {
  return (
    <>
      <img
        src={`${import.meta.env.BASE_URL}Python-logo-notext.svg.webp`}
        alt="Símbolo do Python"
        width="48"
        height="48"
        className="inline-block align-middle"
      />
      <span className="ml-2 text-xl font-semibold uppercase">Python: Primeiros Passos</span>
    </>
  )
}