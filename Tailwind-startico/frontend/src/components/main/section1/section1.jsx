import "./index.scss";
import leftphoto from "../../../assets/left-photo.png";
import icon from "../../../assets/icon.png";

function Section1() {
    return (
        <section className="section1">
            <div className="section1-wrapper">
                <div className="section1-image">
                    <img src={leftphoto} alt="People working" />
                    <div className="section1-card">
                        <div className="section1-card-info">
                            <div className="section1-card-value">86%</div>
                            <div className="section1-card-text">Increased in sales</div>
                        </div>
                        <img src={icon} alt="icon" className="section1-card-icon" />
                    </div>
                </div>
                <div className="section1-content">
                    <div className="section1-tag">Speed</div>
                    <h2 className="section1-title">Faster than ever before</h2>
                    <p className="section1-desc">
                        Morbi tristique cursus diam, at viverra felis malesuada eu. Duis
                        iaculis velit ac urna fermentum interdum. Ut auctor vitae nisi eget
                        varius. Phasellus rutrum pellentesque lectus pulvinar dapibus aenean
                        dui justo, tempus sed odio.
                    </p>
                    <div className="section1-actions">
                        <button className="btn btn-primary">Get started</button>
                        <button className="btn btn-link">Try for free</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Section1;
