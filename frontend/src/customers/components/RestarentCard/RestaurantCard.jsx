import React from "react";
import "./Restaurant.css";
import { useNavigate } from "react-router-dom";
import { Card, Chip, IconButton } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorites } from "../../../State/Authentication/Action";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { isPresentInFavorites } from "../../../config/logic";

const RestaurantCard = ({ data, index }) => {
  const navigate = useNavigate();
  const { auth } = useSelector((store) => store);
  const jwt = localStorage.getItem("jwt");
  const dispatch = useDispatch();

  const handleAddToFavorites = () => {
    dispatch(addToFavorites({ restaurantId: data.id, jwt: auth.jwt || jwt }));
  };

  const navigateToRestaurant = () => {
    if (data.open)
      navigate(`/restaurant/${data.address.city}/${data.name}/${data.id}`);
  };

  return (
    <Card 
      className="m-3 w-[18rem] productCard transition-transform duration-300 hover:scale-105"
      sx={{
        backgroundColor: "#16162A",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      <div 
        onClick={navigateToRestaurant} 
        className={`${data.open ? "cursor-pointer" : "cursor-not-allowed opacity-70"} relative`}
      >
        <img
          className="w-full h-[10rem] object-cover"
          src={data.images[0]}
          alt={data.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <Chip
          size="small"
          className="absolute top-3 left-3"
          sx={{
            backgroundColor: data.open ? "#22C55E" : "#EF4444",
            color: "white",
            fontWeight: 600,
          }}
          label={data.open ? "Open" : "Closed"}
        />
      </div>
      <div className="p-4 flex w-full justify-between items-start">
        <div className="space-y-1 flex-1">
          <p className="font-semibold text-lg text-white">{data.name}</p>
          <p className="text-gray-400 text-sm">
            {data.description.length > 40
              ? data.description.substring(0, 40) + "..."
              : data.description}
          </p>
        </div>
        <IconButton 
          onClick={handleAddToFavorites}
          sx={{
            "&:hover": {
              backgroundColor: "rgba(255, 107, 53, 0.1)",
            }
          }}
        >
          {isPresentInFavorites(auth.favorites, data) ? (
            <FavoriteIcon sx={{ color: "#FF6B35" }} />
          ) : (
            <FavoriteBorderIcon sx={{ color: "#9CA3AF" }} />
          )}
        </IconButton>
      </div>
    </Card>
  );
};

export default RestaurantCard;
