import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./shimmer";

const Body = () => {
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  console.log("body rendered");

  useEffect(() => {
    apiFetch();
  }, []);

  const apiFetch = async () => {
    try {
      const data = await fetch("https://namastedev.com/api/v1/listRestaurants");
      const json = await data.json();

      const cards = json?.data?.data?.cards || [];
      const list =
        cards.find(
          (c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants
        )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

      setAllRestaurants(list);
      setRestaurants(list);
    } catch (err) {
      console.error("Failed to fetch restaurants", err);
    }
  };

  if(restaurants.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      <div className="search">
        <input id="search" type="text" placeholder="Search for restaurants" value={searchTerm}
         onChange={(e) => setSearchTerm(e.target.value)} />
        <button id="search" onClick={() => {
          setRestaurants(allRestaurants.filter((r) => r.info.name.toLowerCase().includes(searchTerm.toLowerCase())));
        }} >Search</button>
      </div>
      <button
        id="search-btn"
        onClick={() => {
          setRestaurants(allRestaurants.filter((r) => r.info.avgRating > 4));
        }}
      >
        Filter Top Rated Restaurants
      </button>
      <button onClick={() => setRestaurants(allRestaurants)}>Show All</button>

      <div className="restaurant-list">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resdata={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;