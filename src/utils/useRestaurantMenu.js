import { useState, useEffect } from "react";
import { FETCH_MENU_URL } from "../utils/constant";

const useRestaurantMenu = (id) => {
    const [menuData, setMenuData] = useState(null);
     
    useEffect(() => {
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
  };

  return menuData;
}

export default useRestaurantMenu;