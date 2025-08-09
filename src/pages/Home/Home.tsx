import Header from "../../components/Header/Header";
import Weather from "../../components/weather/Weather";
import { WeatherPreferenceProvider } from "../../providers/watherPreference";

const Home = () => {
  return (
    <WeatherPreferenceProvider>
      <main>
        <Header />
        <Weather />
      </main>
    </WeatherPreferenceProvider>
  );
};

export default Home;
