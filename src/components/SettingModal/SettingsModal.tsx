import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { BiCheck, BiMapPin, BiMoon, BiSun } from "react-icons/bi";
import { useTheme } from "../../providers/ThemeProvider";
import { SettingsModalProps } from "../../types";

const cities = [
  "Tashkent",
  "Samarkand",
  "Bukhara",
  "Andijan",
  "Namangan",
  "Fergana",
  "Nukus",
  "Urgench",
  "Jizzax",
  "Qashqadaryo",
  "Sirdaryo",
  "Karakalpakstan",
  "Navoiy",
];

const SettingsModal = ({ isOpen, onClose, buttonRef }: SettingsModalProps) => {
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, right: 0 });

  useEffect(() => {
    if (buttonRef.current && isOpen) {
      const rect = buttonRef.current.getBoundingClientRect();
      setButtonPosition({
        top: rect.bottom + window.scrollY + 8,
        right: window.innerWidth - rect.right,
      });
    }
  }, [isOpen, buttonRef]);

  useEffect(() => {
    const savedCity = localStorage.getItem("defaultCity");
    if (savedCity) {
      setSelectedCity(savedCity);
    }
    const savedTheme = localStorage.getItem("theme");
    setIsDarkMode(savedTheme === "dark");
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    localStorage.setItem("defaultCity", city);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("default-city-changed", { detail: { city } })
      );
    }
  };

  const { toggleTheme } = useTheme();

  const toggleButton = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
    toggleTheme();
  };

  if (typeof window === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[9998] bg-black bg-opacity-20 h-screen w-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed z-[9999] w-80 max-[500px]:w-60 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            style={{
              top: buttonPosition.top,
              right: buttonPosition.right,
            }}
            initial={{
              opacity: 0,
              scale: 0.8,
              y: -20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
              y: -20,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Settings
              </h3>
            </div>

            <div className="p-4 space-y-6">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <BiSun className="w-4 h-4" />
                  Theme
                </h4>
                <div className="flex gap-2">
                  <motion.button
                    onClick={toggleButton}
                    className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl transition-all ${
                      !isDarkMode
                        ? "bg-orange-100 text-orange-600 border-2 border-orange-200"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 border-2 border-transparent"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <BiSun className="w-4 h-4" />
                    <span className="text-sm font-medium">Light</span>
                  </motion.button>

                  <motion.button
                    onClick={toggleButton}
                    className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl transition-all ${
                      isDarkMode
                        ? "bg-blue-100 text-blue-600 border-2 border-blue-200"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 border-2 border-transparent"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <BiMoon className="w-4 h-4" />
                    <span className="text-sm font-medium">Dark</span>
                  </motion.button>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <BiMapPin className="w-4 h-4" />
                  Default City
                </h4>

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {cities.map((city) => (
                    <motion.button
                      key={city}
                      onClick={() => handleCitySelect(city)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-left ${
                        selectedCity === city
                          ? "bg-cyan-100 text-cyan-700 border-2 border-cyan-200"
                          : "bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 border-2 border-transparent"
                      }`}
                      whileHover={{ scale: 0.97 }}
                      whileTap={{ scale: 0.99 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: cities.indexOf(city) * 0.05 }}
                    >
                      <span className="font-medium">{city}</span>
                      {selectedCity === city && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30,
                          }}
                        >
                          <BiCheck className="w-4 h-4" />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    localStorage.removeItem("defaultCity");
                    window.location.reload();
                  }}
                  className="w-full h-10 rounded-xl border border-slate-400 dark:border-white text-white bg-red-400 mt-5"
                >
                  Clear (Default City)
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default React.memo(SettingsModal);
