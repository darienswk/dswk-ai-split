import Couple from './Couple'
import { FEATURES } from './features'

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
          <a key={feature.key} className="card" href={`#/${feature.key}`}>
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
