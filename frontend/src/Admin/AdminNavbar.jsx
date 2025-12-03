import MenuIcon from '@mui/icons-material/Menu';
import RestaurantIcon from "@mui/icons-material/Restaurant";
import { IconButton } from "@mui/material";

const AdminNavbar = ({handleOpenSideBar}) => {
  return (
    <div className="lg:hidden px-5 z-50 py-3 bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] flex justify-between items-center shadow-lg">
      <div className="flex items-center space-x-3">
        <IconButton 
          onClick={handleOpenSideBar}
          sx={{ color: "white" }}
        >
          <MenuIcon />
        </IconButton>
        <div className="flex items-center space-x-2">
          <RestaurantIcon sx={{ fontSize: "1.8rem", color: "white" }} />
          <span className="logo-font text-white text-2xl tracking-wide">
            Food Adda
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;
