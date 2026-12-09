import albums from './albums';
import profile from './profile';
import support from './support'; // ✅ Import the new support menu

// ==============================|| MENU ITEMS ||============================== //

const menuItems = {
  items: [albums, profile, support] // ✅ Add it to the list
};

export default menuItems;