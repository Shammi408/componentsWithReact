import Uicomp from './Uicomp'
import './App.css'

function App() {
  const commonItems = [
    "1 lorem ipsum",
    "Lorem, ipsum dolor.",
    "Monthly Updates",
  ];

  return (
    <div className="pricing-page">
      <header className="pricing-header">
        <div>
          <h1 className="pricing-title">
            The Right Plan for{" "}
            <span className="highlight">Your Business</span>
          </h1>
        </div>
        <p className="pricing-subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
          quod in iure vero. Facilis magnam, sed officiis commodi labore odit.
        </p>
      </header>

      <div className="divider" />

      <section className="pricing-list">
        <Uicomp title="Starter" items={commonItems} price="Free" />
        <Uicomp title="Lorem Plus" items={commonItems} price="$32.00" />
        <Uicomp title="Lorem Pro" items={commonItems} price="$50.00" />
      </section>
    </div>
  )
}

export default App
