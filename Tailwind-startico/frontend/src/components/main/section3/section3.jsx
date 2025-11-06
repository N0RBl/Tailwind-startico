import "./index.scss";
import rightphoto from "../../../assets/left-photo.png";
import head from '../../../assets/head.png'
import stop from '../../../assets/stop.png'
import time from '../../../assets/time.png'

function Section3() {
    return (
        <section className="section3">
            <div className="section3-wrapper">
                <div className="section3-content">
                    <div className="section3-tag">Efficient</div>
                    <h2 className="section3-title">Straight to the point</h2>
                    <p className="section3-desc">
                        Vivamus ante dolor, condimentum eget dignissim vitae, malesuada sed urna.
                        Aenean consequat risus tortor, quis porta.
                    </p>

                    <div className="section3-features">
                        <div className="feature">
                            <img src={stop} alt="icon" className="feature-icon" />
                            <div className="feature-info">
                                <h4>No meetings</h4>
                                <p>
                                    Porta non eros. Ut finibus viverra neque, sed vestibulum tellus
                                    volutpat ac cras at massa.
                                </p>
                            </div>
                        </div>
                        <div className="feature">
                            <img src={time} alt="icon" className="feature-icon" />
                            <div className="feature-info">
                                <h4>24/7 customer support</h4>
                                <p>
                                    Praesent consequat erat in orci lobortis, in accumsan orci vestibulum
                                    nam et dictum.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="section3-actions">
                        <button className="btn btn-primary">Get started</button>
                        <button className="btn btn-link">Try for free</button>
                    </div>
                </div>

                <div className="section3-image">
                    <img src={rightphoto} alt="Person working" />
                    <div className="section3-card">
                        <div className="section3-card-info">
                            <div className="section3-card-value">74%</div>
                            <div className="section3-card-text">Increased in productivity</div>
                        </div>
                        <img src={head} alt="icon" className="section3-card-icon" />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Section3;
