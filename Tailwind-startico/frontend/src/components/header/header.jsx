import "./index.scss";
import Firm1 from '../../assets/logo-firm1.png'
import Firm2 from '../../assets/logo-firm2.png'
import Firm3 from '../../assets/logo-firm3.png'
import Firm4 from '../../assets/logo-firm4.png'
import Back from '../../assets/back-girl.png'

function Header() {
    return (
        <header className="header">
            <div className="hero">
                <div className="hero-content">
                    <h1>Head start your business today!</h1>
                    <p>
                        Consectetur adipiscing elit. Integer sagittis quam magna, quis sollicitudin
                        lorem ornare ut. Nullas et scelerisque mauris.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary">Get started</button>
                        <button className="btn-link">Try for free →</button>
                    </div>
                    <div className="hero-logos">
                        <img src={Firm1} alt="logo" />
                        <img src={Firm2} alt="logo" />
                        <img src={Firm3} alt="logo" />
                        <img src={Firm4} alt="logo" />
                    </div>
                </div>
            </div>

            <div className="hero-image">
                <img src={Back} alt="Business introduction" />
                <button className="btn-video">Watch Introduction</button>
            </div>
        </header>
    );
}

export default Header;
