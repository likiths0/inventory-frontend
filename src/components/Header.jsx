import { Bell, Search, User, ChevronDown, LogOut, Settings, HelpCircle, X, Check, Mail } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useLocation , useNavigate} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext"; 


export default function Header() {

  const{user,logout}=useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location.pathname.split("/").pop();
  const pageTitle = pathName ? pathName.replace(/-/g, " ").toUpperCase() : "DASHBOARD";

  // Use user data from context
  const name = user?.name || "Guest";
  const email = user?.email || "guest@cedlabs.in";
  const role = user?.role || "Guest";

  // Extract first name for display
  const firstName = name.split(" ")[0];
  const capitalizedFirstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "New order received", time: "2 mins ago", read: false, type: "order" },
    { id: 2, title: "Inventory low on PCB components", time: "1 hour ago", read: true, type: "inventory" },
    { id: 3, title: "System update available", time: "3 hours ago", read: true, type: "system" },
    { id: 4, title: "New message from client", time: "5 hours ago", read: false, type: "message" }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;
  const profileRef = useRef(null);
  const notificationsRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case "order":
        return <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
          </svg>
        </div>;
      case "inventory":
        return <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
          </svg>
        </div>;
      case "message":
        return <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
          <Mail className="h-5 w-5 text-green-600" />
        </div>;
      default:
        return <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
          </svg>
        </div>;
    }
  };

  return (
    <header className="w-full px-6 py-4 flex justify-between items-center bg-white/90 backdrop-blur-lg border-b border-gray-200/60 shadow-sm sticky top-0 z-50">
      {/* Left: Page title with gradient accent */}
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"
          ></motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent tracking-tight"
          >
            {pageTitle}
          </motion.h1>
        </div>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm text-gray-500 ml-4 mt-1"
        >
          Welcome back! Here's your {pageTitle.toLowerCase()} overview.
        </motion.p>
      </div>

      {/* Right: Enhanced actions */}
      <div className="flex items-center gap-4">
        {/* Enhanced search box with glassmorphism */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className={`relative transition-all duration-300 ${searchFocused ? 'w-96' : 'w-72'}`}
        >
          <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-blue-50/30 to-purple-50/30 opacity-0 transition-opacity duration-300 ${searchFocused ? 'opacity-100' : ''}`}></div>
          <input
            type="text"
            placeholder="Search orders, inventory, clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="relative w-full pl-11 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-200 placeholder:text-gray-400 hover:bg-white/90 shadow-sm"
          />
          <Search size={18} className="absolute top-2.5 left-3.5 text-gray-400 transition-colors duration-200" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute top-2.5 right-3.5 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </motion.div>

        {/* Enhanced notification bell with dropdown */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="relative"
          ref={notificationsRef}
        >
          <button 
            className="p-2.5 rounded-xl hover:bg-gray-100/70 transition-all duration-200 group relative"
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
          >
            <Bell size={20} className="text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
            {unreadCount > 0 && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center shadow-sm"
              >
                <span className="text-xs text-white font-medium">{unreadCount}</span>
              </motion.div>
            )}
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-semibold text-gray-800">Notifications ({unreadCount} new)</h3>
                  <button 
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                    onClick={markAllAsRead}
                  >
                    <Check size={14} className="mr-1" /> Mark all as read
                  </button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map(notification => (
                      <motion.div 
                        key={notification.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: notification.id * 0.05 }}
                        className={`p-4 border-b border-gray-100 hover:bg-gray-50/50 cursor-pointer transition-colors ${!notification.read ? 'bg-blue-50/30' : ''}`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex gap-3">
                          {getNotificationIcon(notification.type)}
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <p className="font-medium text-gray-800">{notification.title}</p>
                              {!notification.read && (
                                <span className="w-2 h-2 bg-blue-500 rounded-full ml-2 mt-1.5"></span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                        <Bell size={24} className="text-gray-400" />
                      </div>
                      <p className="text-gray-500">No notifications yet</p>
                    </div>
                  )}
                </div>
                <div className="p-3 text-center border-t border-gray-100">
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>  

        {/* Enhanced profile section with dropdown */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="relative"
          ref={profileRef}
        >
          <div 
            className="flex items-center gap-3 p-2 pr-3 rounded-xl hover:bg-gray-50/70 transition-all duration-200 cursor-pointer group"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            {/* Profile avatar with status */}
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-sm">
                <User size={18} className="text-white" />
              </div>
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  boxShadow: ["0 0 0 0 rgba(74, 222, 128, 0)", "0 0 0 4px rgba(74, 222, 128, 0.3)", "0 0 0 0 rgba(74, 222, 128, 0)"]
                }}
                transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
                className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"
              ></motion.div>
            </div>
            
            {/* Profile info */}
            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="font-semibold text-gray-800 text-sm">{capitalizedFirstName}</p>
                <p className="text-xs text-gray-500">{role}</p>
              </div>
              <ChevronDown 
                size={16} 
                className={`text-gray-400 group-hover:text-gray-600 transition-all duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} 
              />
            </div>
          </div>

          {/* Profile dropdown */}
          <AnimatePresence>
            {isProfileOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-sm">
                    <User size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{capitalizedFirstName}</p>
                    <p className="text-xs text-gray-500 truncate max-w-[180px]">{email}</p>
                  </div>
                </div>
                
                <div className="py-1">
                  <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50/80 transition-colors group">
                    <User size={16} className="mr-3 text-gray-500 group-hover:text-blue-500" />
                    <span className="group-hover:text-blue-600">My Profile</span>
                  </a>
                  <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50/80 transition-colors group">
                    <Settings size={16} className="mr-3 text-gray-500 group-hover:text-blue-500" />
                    <span className="group-hover:text-blue-600">Account Settings</span>
                  </a>
                  <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50/80 transition-colors group">
                    <HelpCircle size={16} className="mr-3 text-gray-500 group-hover:text-blue-500" />
                    <span className="group-hover:text-blue-600">Help & Support</span>
                  </a>
                </div>
                
                <div className="p-3 border-t border-gray-100">
                  <button 
                  onClick={() => {
                    logout();
                    navigate('/'); // or wherever you want to redirect after logout
                  }}
                  className="w-full flex items-center justify-center px-4 py-2 text-sm text-red-600 hover:bg-red-50/80 rounded-lg transition-colors group"
                >
                  <LogOut size={16} className="mr-2 group-hover:animate-pulse" />
                  Sign Out
                </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </header>
  );
}