import "./index.scss";
import news1 from "../../../assets/news.png";
import news2 from "../../../assets/news2.png";
import news3 from "../../../assets/news3.png";

function Section6() {
    return (
        <section className="section6">
            <div className="section6-header">
                <span className="badge">Blog</span>
                <h3>Our latest blogs</h3>
                <p>Accumsan semper euismod dolor vitae metus.</p>
            </div>

            <div className="section6-grid">
                <div className="blog-card">
                    <div className="blog-img">
                        <img src={news1} alt="Top 10 mistakes startups in 2022" />
                    </div>
                    <div className="blog-content">
                        <div className="meta">
                            <span className="tag">Business</span>
                            <span className="time">7 min read</span>
                        </div>
                        <h3 className="title">
                            Top 10 mistakes startups in 2022 make and how to avoid them
                        </h3>
                        <p className="desc">
                            Ipsum nostrum nihil. Veniam sit eius sed non accusamus ut
                            officiis. Eligendi impedit rerum et beatae itaque corrupti.
                        </p>
                        <a href="#" className="readmore">Read more</a>
                    </div>
                </div>

                <div className="blog-card">
                    <div className="blog-img">
                        <img src={news2} alt="How many participants for a new hire interview" />
                    </div>
                    <div className="blog-content">
                        <div className="meta">
                            <span className="tag">Business</span>
                            <span className="time">11 min read</span>
                        </div>
                        <h3 className="title">How many participants for a new hire interview</h3>
                        <p className="desc">
                            Et ad placeat quo rerum earum. Est est ea perspiciatis facere
                            voluptas qui sit exercitationem autem.
                        </p>
                        <a href="#" className="readmore">Read more</a>
                    </div>
                </div>

                <div className="blog-card">
                    <div className="blog-img">
                        <img src={news3} alt="Two business tools that have made my job easier" />
                    </div>
                    <div className="blog-content">
                        <div className="meta">
                            <span className="tag">Tools</span>
                            <span className="time">5 min read</span>
                        </div>
                        <h3 className="title">
                            Two business tools that have made my job way easier
                        </h3>
                        <p className="desc">
                            Est est ea perspiciatis facere voluptas qui sit exercitationem
                            autem. Et ad placeat quo rerum earum.
                        </p>
                        <a href="#" className="readmore">Read more</a>
                    </div>
                </div>
            </div>

            <div className="section6-footer">
                <button className="viewall">View all</button>
            </div>
        </section>
    );
}

export default Section6;
