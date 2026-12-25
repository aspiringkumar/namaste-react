import { useEffect, useState } from "react";
import Shimmer from "./shimmer";
import { useParams } from "react-router-dom";
//import { FETCH_MENU_URL } from "../utils/constant";     
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  //const [menuData, setMenuData] = useState(null);
   
  const { id } = useParams(); // Get the restaurant ID from the URL parameters

    console.log("Restaurant ID:", id); // Log the restaurant ID to the console

      const menuData = useRestaurantMenu(id); // Use the custom hook to fetch menu data


 /* useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await fetch(
        `${FETCH_MENU_URL}${id}`
      );
      const data = await response.json();
      setMenuData(data);
    } catch (error) {
      console.error("Error fetching restaurant menu:", error);
    }
  };*/

  if (menuData === null) return <Shimmer />;

  const cards = menuData?.data?.cards || [];

  // Restaurant info
  const { name, cuisines, costForTwo } =
    cards[2]?.card?.card?.info || {};

  // All menu categories (filter out empty {} cards)
  const categories =
    cards
      .find((c) => c?.groupedCard)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter((c) =>
        c?.card?.card?.["@type"]?.endsWith("ItemCategory")
      ) || [];

  return (
    <div>
      <h1>{name}</h1>
      <p>{cuisines?.join(", ")} - {costForTwo}</p>

      {categories.map((cat) => {
        const { title, itemCards } = cat.card.card;
        return (
          <div key={title}>
            <h2>{title} ({itemCards.length})</h2>
            <ul>
              {itemCards.map((item) => {
                const { id, name, price, defaultPrice } = item.card.info;
                return (
                  <li key={id}>
                    {name} - ₹{(price || defaultPrice) / 100}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default RestaurantMenu;