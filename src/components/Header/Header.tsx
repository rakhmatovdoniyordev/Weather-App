import { BiSearch, BiX } from "react-icons/bi";
import { IoSettingsOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import React, { useRef, useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import SettingsModal from "../SettingModal/SettingsModal";
import { useGeolocation } from "../../hooks/useGeolocation";
import { useQuery } from "@tanstack/react-query";
import { request } from "../../api";
import { useWeatherPreference } from "../../providers/watherPreference";

const Header = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const { setSearchCity, selectedCity } = useWeatherPreference();
  const { coords } = useGeolocation();

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const clearSearch = () => {
    setSearchValue("");
  };

  const { data } = useQuery({
    queryKey: ["geolocation", coords],
    enabled: !!coords,
    queryFn: async () => {
      const response = await request.get("/weather", {
        params: {
          lat: coords?.lat,
          lon: coords?.lon,
        },
      });
      return response.data;
    },
  });

  return (
    <header className="py-4">
      <div className="container mx-auto px-4">
        <nav className="bg-[#75d3ff71] dark:bg-[#41424371] relative backdrop-blur-sm p-4 rounded-full max-[500px]:rounded-xl flex items-center justify-between gap-2 max-[500px]:h-32 max-[500px]:items-start">
          <div className="flex items-center gap-2 max-[500px]:mt-[10px]">
            <FaLocationDot className="text-2xl text-white" />
            <p className="text-white">{selectedCity || data?.name}</p>
          </div>
          <div className="w-full max-w-md max-[770px]:max-w-52 max-[500px]:top-[50%]  absolute left-1/2 transform -translate-x-1/2">
            <motion.form
              className="relative"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={(e) => {
                e.preventDefault();
                if (searchValue.trim()) {
                  setSearchCity(searchValue.trim());
                }
              }}
            >
              <motion.div
                className={`relative flex items-center bg-[#eaf8f7] dark:bg-[#777777c4] rounded-full transition-all duration-300 ${
                  isFocused
                    ? "shadow-lg ring-2 ring-cyan-400 ring-opacity-30"
                    : "shadow-sm"
                }`}
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.div
                  className="absolute left-4 z-10"
                  animate={{
                    scale: isFocused ? 1.1 : 1,
                    color: isFocused ? "#06b6d4" : "#374151",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <BiSearch className="w-5 h-5 dark:text-gray-200" />
                </motion.div>

                <motion.input
                  type="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className="w-full py-3 pl-12 pr-12 bg-transparent rounded-full outline-none text-gray-800 dark:text-gray-200 placeholder-gray-600 text-base dark:placeholder-gray-200"
                  placeholder="Enter a city"
                  whileFocus={{ scale: 1.005 }}
                />

                <AnimatePresence>
                  {searchValue && (
                    <motion.button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-4 p-1 rounded-full hover:bg-white hover:bg-opacity-50 transition-colors"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.2 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <BiX className="w-4 h-4 text-gray-500 dark:text-gray-200" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.form>
          </div>
          <div>
            <div className="relative">
              <motion.button
                ref={buttonRef}
                onClick={toggleModal}
                className="flex justify-center items-center p-3 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-600"
                whileHover={{
                  scale: 1.05,
                  rotate: 90,
                }}
                whileTap={{
                  scale: 0.95,
                  rotate: 180,
                }}
                animate={{
                  rotate: isModalOpen ? 90 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
              >
                <motion.div
                  animate={{
                    scale: isModalOpen ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <IoSettingsOutline className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </motion.div>
              </motion.button>

              <SettingsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                buttonRef={buttonRef}
              />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default React.memo(Header);
