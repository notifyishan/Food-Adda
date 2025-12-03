import * as React from "react";
import Drawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import { useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LogoutIcon from "@mui/icons-material/Logout";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { Dashboard } from "@mui/icons-material";
import ShopTwoIcon from "@mui/icons-material/ShopTwo";
import { logout } from "../State/Authentication/Action";
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import CategoryIcon from '@mui/icons-material/Category';
import RestaurantIcon from "@mui/icons-material/Restaurant";

const menu = [
  { title: "Dashboard", icon: <Dashboard />, path: "/" },
  { title: "Orders", icon: <ShoppingBagIcon />, path: "/orders" },
  { title: "Menu", icon: <ShopTwoIcon />, path: "/menu" },
  { title: "Food Category", icon: <CategoryIcon />, path: "/category" },
  { title: "Details", icon: <AdminPanelSettingsIcon />, path: "/details" },
  { title: "Logout", icon: <LogoutIcon />, path: "/" },
];

export default function AdminSidebar({ handleClose, open }) {
  const isSmallScreen = useMediaQuery("(max-width:1080px)");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { restaurant } = useSelector(store => store);

  const handleNavigate = (item) => {
    navigate(`/admin/restaurant${item.path}`);
    if (item.title === "Logout") {
      navigate("/");
      dispatch(logout());
    } else if (item.title === "Restaurants") {
      navigate("/admin");
    }
    handleClose();
  };

  return (
    <div>
      <React.Fragment>
        <Drawer
          sx={{ zIndex: 1 }}
          anchor={"left"}
          open={open}
          onClose={handleClose}
          variant={isSmallScreen ? "temporary" : "permanent"}
        >
          <div className="w-[70vw] lg:w-[20vw] h-[100vh] flex flex-col text-xl bg-[#16162A]">
            <div className="flex items-center space-x-2 p-5 mb-4">
              <RestaurantIcon sx={{ fontSize: "2rem", color: "#FF6B35" }} />
              <span className="logo-font text-white text-2xl">
                Food Adda
              </span>
            </div>
            <Divider sx={{ backgroundColor: "rgba(255,255,255,0.1)" }} />
            <div className="flex flex-col justify-center flex-1 space-y-2 py-4">
              {menu.map((item, i) => (
                <React.Fragment key={i}>
                  <div
                    onClick={() => handleNavigate(item)}
                    className="px-5 py-3 flex items-center space-x-4 cursor-pointer hover:bg-[#FF6B35]/10 transition-colors duration-200 mx-2 rounded-lg"
                  >
                    <span className="text-[#FF6B35]">{item.icon}</span>
                    <span className="text-gray-200">{item.title}</span>
                  </div>
                  {i !== menu.length - 1 && (
                    <Divider sx={{ backgroundColor: "rgba(255,255,255,0.05)", mx: 2 }} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Drawer>
      </React.Fragment>
    </div>
  );
}
