import { useEffect, useState } from "react";
import "./index.scss";
import user1 from "../../../assets/user1.png";
import user2 from "../../../assets/user2.png";
import user3 from "../../../assets/user3.png";
import user4 from "../../../assets/user4.png";
import user5 from "../../../assets/user5.png";
import user6 from "../../../assets/user6.png";

const images = {
    "user1.png": user1,
    "user2.png": user2,
    "user3.png": user3,
    "user4.png": user4,
    "user5.png": user5,
    "user6.png": user6,
};

function Section4() {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/reviews")
            .then((res) => res.json())
            .then((data) => setReviews(data))
            .catch((err) => console.error("Ошибка загрузки отзывов:", err));
    }, []);

    return (
        <section className="section4">
            <div className="section4-header">
                <h2>A words from our customers</h2>
                <p>Eu turpis vel, maximus condimentum turpis faucibus dictum accumsan.</p>
            </div>

            <div className="section4-grid">
                {reviews.map((review) => (
                    <div className="review-card" key={review.id}>
                        <div className="stars">{"★★★★★"}</div>
                        <p className="review-text">“{review.text}”</p>
                        <div className="review-user">
                            <img src={images[review.img]} alt={review.name} />
                            <div>
                                <h4>{review.name}</h4>
                                <span>{review.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Section4;
