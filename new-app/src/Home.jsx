const FEATURES = [
  { href: '#/venues', name: 'Venues', description: 'Save places with links and notes' },
]

export default function Home() {
  return (
    <nav className="features" aria-label="Features">
      {FEATURES.map((feature) => (
        <a key={feature.href} className="card" href={feature.href}>
          <h2>{feature.name}</h2>
          <p>{feature.description}</p>
        </a>
      ))}
    </nav>
  )
}
