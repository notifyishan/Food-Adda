import React, { useEffect } from "react";
import "./HomePage.css";
import MultipleItemsCarousel from "../../components/MultiItemCarousel/MultiItemCarousel";
import RestaurantCard from "../../components/RestarentCard/RestaurantCard";
import { useDispatch, useSelector } from "react-redux";
import { getAllRestaurantsAction } from "../../../State/Customers/Restaurant/restaurant.action";

const HomePage = () => {
  const { auth, restaurant } = useSelector((store) => store);
  const dispatch = useDispatch();

  useEffect(() => {
    if (auth.user) {
      dispatch(getAllRestaurantsAction(localStorage.getItem("jwt")));
    }
  }, [auth.user]);

  return (
    <div className="">
      <section className="-z-50 banner relative flex flex-col justify-center items-center">
        <div className="w-[90vw] lg:w-[50vw] z-10 text-center">
          <p className="logo-font text-4xl lg:text-8xl text-white z-10 py-5 drop-shadow-lg">
            Food Adda
          </p>
          <p className="z-10 text-gray-200 text-lg lg:text-3xl font-light tracking-wide">
            Taste the Convenience: Food, Fast and Delivered.
          </p>
        </div>

        <div className="cover absolute top-0 left-0 right-0"></div>
        <div className="fadout"></div>
      </section>

      <section className="p-10 lg:py-10 lg:px-20">
        <div className="">
          <p className="text-2xl font-semibold text-gray-300 py-3 pb-10">
            Top Meals
          </p>
          <MultipleItemsCarousel />
        </div>
      </section>

      <section className="px-5 lg:px-20 pb-10">
        <div className="">
          <h1 className="text-2xl font-semibold text-gray-300 py-3">
            Order From Our Handpicked Favorites
          </h1>
          <div className="flex flex-wrap items-center justify-around gap-5">
            {restaurant.restaurants.map((item, i) => (
              <RestaurantCard data={item} index={i} key={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
