import { IMAGE_CDN_URL } from "../utils/constant";

const RestaurantCard = ({ resdata }) => {
  const { name, cuisines, avgRating, cloudinaryImageId, costForTwo } = resdata?.info || {};

  return (
    <div className="restaurant-card">
      <img
        className="restaurant-image"
        src={IMAGE_CDN_URL + cloudinaryImageId}
        alt={name}
      />
      <h3 className="restaurant-name">{name}</h3>
      <p className="restaurant-cuisine">{cuisines?.join(", ")}</p>
      <p className="restaurant-rating">Rating: {avgRating}</p>
      <p>{costForTwo}</p>
    </div>
  );
};

export default RestaurantCard;