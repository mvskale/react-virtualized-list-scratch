import "./listcard.css";
import { FaStar } from "react-icons/fa";

const getConvertedReviewCount = (reviewCount) => {
  if (reviewCount < 1000) {
    return reviewCount;
  }
  return (reviewCount / 1000).toFixed(1) + "k";
};
const getRatingStar = (rating) => {
  return [...Array(5)].map((_, index) => {
    const currInd = index + 1;
    return (
      <FaStar
        key={currInd}
        size={18}
        color={currInd <= rating ? "#ffc107" : "#e4e5e9"}
      />
    );
  });
};
export const ListCard = (props) => {
  const {
    imageUrl,
    title,
    brand,
    color,
    mrp,
    rating,
    reviewCount,
    price,
    discountPercent,
  } = props;
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  });
  return (
    <div className="ListCardContainer">
      <img
        src={imageUrl}
        loading="lazy"
        decoding="async"
        alt={title}
        width={140}
        height={140}
        className="img_url"
      />
      <div className="title">{title}</div>
      <div className="brand">{brand.toUpperCase()}</div>
      <div className="rating">
        <span>{rating}</span>
        {getRatingStar(rating)}
      </div>
      <div className="reviewCount">
        ({getConvertedReviewCount(reviewCount)})
      </div>
      <div className="discountPercent">{discountPercent}%</div>
      <div className="price">{formatter.format(price)}</div>
      <div className="mrp">{formatter.format(mrp)}</div>
      <div className="color">Color: {color}</div>
    </div>
  );
};
