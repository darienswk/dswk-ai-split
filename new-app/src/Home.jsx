import Couple from './Couple'

const FEATURES = [
  {
    href: '#/venues',
    icon: '🏡',
    name: 'Venues',
    description: 'Save places with links and notes',
  },
]

export default function Home() {
  return (
    <>
      <div className="hero">
        <Couple />
        <h2>Two bears, one big day</h2>
        <p>What shall we plan together?</p>
      </div>
      <nav className="features" aria-label="Features">
        {FEATURES.map((feature) => (
          <a key={feature.href} className="card" href={feature.href}>
            <span className="icon" aria-hidden="true">
              {feature.icon}
            </span>
            <div>
              <h2>{feature.name}</h2>
              <p>{feature.description}</p>
            </div>
          </a>
        ))}
      </nav>
    </>
  )
}
