
function Uicomp({title, items, price}) {
    
    function doSomething() {
        alert(`You selected: ${title}`);
    }
    return (
        <div className="plan-row">
            <div className="plan-title">{title}</div>
            <ul className="plan-features">
                {items.map((item) =>(
                    <li key={item}>
                        <span className="check-icon">✔</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
            
                <div className="plan-price">{price}</div>
                <button className="plan-btn" onClick={doSomething}>
                    Get Started
                </button>
            
        </div>
    );
}
export default Uicomp;