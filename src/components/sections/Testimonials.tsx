const testimonials = [
  {
    quote: 'Recebi uma avaliação séria e uma orientação que faz sentido para o meu caso, sem promessas exageradas.',
    name: 'M.R., 42 anos',
  },
  {
    quote: 'O processo é completamente discreto. Nenhum constrangimento, só clareza médica e acompanhamento de verdade. Exatamente o que eu precisava.',
    name: 'F.L., 38 anos',
  },
  {
    quote: 'Finalmente um médico que me ouviu de verdade, com calma e sem julgamento.',
    name: 'R.S., 47 anos',
  },
  {
    quote: 'A telemedicina facilitou tudo. Consulta rápida, discreta e com acompanhamento real, sem precisar sair de casa.',
    name: 'T.M., 35 anos',
  },
]

const doubled = [...testimonials, ...testimonials]

export function Testimonials() {
  return (
    <section className="test-v4" id="depoimentos" data-navbar-theme="dark">

      <div className="test-v4__header">
        <span className="label-tag label-tag--gold">— DEPOIMENTOS</span>
        <h2 className="test-v4__title">
          O que dizem<br />nossos pacientes.
        </h2>
      </div>

      <div className="test-v4__ticker-wrap">
        <div className="test-v4__ticker">
          {doubled.map((t, i) => (
            <div key={i} className="test-v4__card">
              <span className="test-v4__stars">★★★★★</span>
              <p className="test-v4__quote">"{t.quote}"</p>
              <span className="test-v4__name">{t.name}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
