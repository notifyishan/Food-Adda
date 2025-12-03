import React from "react";
import "./Navbar.css";
import PersonIcon from "@mui/icons-material/Person";
import {
  Avatar,
  Badge,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import Auth from "../../pages/Auth/Auth";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../State/Authentication/Action";
import RestaurantIcon from "@mui/icons-material/Restaurant";

const Navbar = () => {
  const navigate = useNavigate();
  const { auth, cart } = useSelector((store) => store);
  const dispatch = useDispatch();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const navigateToCart = () => {
    navigate("/cart");
  };

  const navigateToProfile = () => {
    auth.user?.role === "ROLE_ADMIN" 
    || auth.user?.role === "ROLE_RESTAURANT_OWNER"
      ? navigate("/admin/restaurant")
      : navigate("/my-profile");
  };

  const handleCloseAuthModel = () => {
    navigate("/");
  };
  const navigateToHome = () => {
    navigate("/");
  };

  const handleLogout = () => {
    dispatch(logout());
    handleCloseMenu();
  };

  return (
    <div className="px-5 z-50 py-3 bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] lg:px-20 flex justify-between items-center shadow-lg">
      <div className="flex items-center space-x-4">
        <div
          onClick={navigateToHome}
          className="lg:mr-10 cursor-pointer flex items-center space-x-2"
        >
          <RestaurantIcon sx={{ fontSize: "2rem", color: "white" }} />
          <span className="logo-font text-white text-2xl lg:text-3xl tracking-wide">
            Food Adda
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-2 lg:space-x-8">
        <IconButton 
          onClick={() => navigate("/search")}
          sx={{ 
            color: "white",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
          }}
        >
          <SearchIcon sx={{ fontSize: "1.5rem" }} />
        </IconButton>
        
        <div className="flex items-center space-x-2">
          {auth.user?.fullName ? (
            <span
              id="demo-positioned-button"
              aria-controls={open ? "demo-positioned-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={
                auth.user?.role === "ROLE_ADMIN"
                  ? handleOpenMenu
                  : navigateToProfile
              }
              className="font-semibold cursor-pointer"
            >
              <Avatar 
                sx={{ 
                  bgcolor: "white", 
                  color: "#FF6B35",
                  fontWeight: 600,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
                }}
              >
                {auth.user.fullName[0].toUpperCase()}
              </Avatar>
            </span>
          ) : (
            <IconButton 
              onClick={() => navigate("/account/login")}
              sx={{ 
                color: "white",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
              }}
            >
              <PersonIcon sx={{ fontSize: "2rem" }} />
            </IconButton>
          )}
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleCloseMenu}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
          >
            <MenuItem
              onClick={() =>
                auth.user?.role === "ROLE_ADMIN"
                  ? navigate("/admin")
                  : navigate("/super-admin")
              }
            >
              Profile
            </MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </div>

        <IconButton 
          onClick={navigateToCart}
          sx={{ 
            color: "white",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
          }}
        >
          <Badge 
            badgeContent={cart.cartItems.length} 
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor: "#0D9488",
                color: "white",
                fontWeight: 600,
              }
            }}
          >
            <ShoppingCartIcon sx={{ fontSize: "1.8rem" }} />
          </Badge>
        </IconButton>
      </div>

      <Auth handleClose={handleCloseAuthModel} />
    </div>
  );
};

export default Navbar;
