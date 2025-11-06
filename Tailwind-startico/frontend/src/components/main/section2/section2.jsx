import "./index.scss";
import vector1 from '../../../assets/Vector1.png'
import vector2 from '../../../assets/Vector2.png'
import vector3 from '../../../assets/Vector3.png'

function Section2() {
    return (
        <section className="section2">
            <div className="section2-wrapper">
                <h2 className="section2-title">
                    Building your very own Startup has never been simpler
                </h2>
                <p className="section2-subtitle">
                    Aenean dui justo, tempus sed odio ut, convallis accumsan nunc.
                    Phasellus mauris sem, porta eu turpis vel, maximus condimentum turpis.
                </p>
                <div className="section2-cards">
                    <div className="section2-card">
                        <img src={vector1} alt="Better results" className="section2-card-icon" />
                        <h3 className="section2-card-title">Better results</h3>
                        <p className="section2-card-text">
                            Vestibulum posuere odio id purus maximus, vel condimentum nunc
                            tincidunt. Duis sit amet vulputate.
                        </p>
                    </div>
                    <div className="section2-card">
                        <img src={vector2} alt="Less paper work" className="section2-card-icon" />
                        <h3 className="section2-card-title">Less paper work</h3>
                        <p className="section2-card-text">
                            Duis convallis eros eu dolor posuere, at amet mollis turpis
                            elementum. Aliquam ut sapien enim.
                        </p>
                    </div>
                    <div className="section2-card">
                        <img src={vector3} alt="More profit" className="section2-card-icon" />
                        <h3 className="section2-card-title">More profit</h3>
                        <p className="section2-card-text">
                            Donec tincidunt est pellentesque, ullamcorper quam sed, aliquam
                            eros. Proin finibus luctus nisi.
                        </p>
                    </div>
                </div>
                <div className="section2-actions">
                    <button className="btn btn-primary">Get started</button>
                    <button className="btn btn-link">Try for free</button>
                </div>
            </div>
        </section>
    );
}

export default Section2;
