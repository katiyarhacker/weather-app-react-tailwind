import { useEffect, useState } from "react";
import {
  Search,
  Wind,
  Droplets,
  Gauge,
  ThermometerSun,
} from "lucide-react";

function App() {
  const [error, setError] = useState("");
  const [city, setCity] = useState("Kanpur");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "2fa9b7fb96dd3f1140019a490c491c3f";

  const fetchWeather = async () => {
    if (!city) {
      setError("please enter city")
    }
    setCity("");
    setError("");
    try {
      setLoading(true);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();
      if (data.cod !== 200) {
        setError("city not found");
        setWeather(null);
        setLoading(false);

        return;
      }
      if (data.cod === "404") {
        setError("City not found");
      }
      if (!navigator.onLine) {
        setError("No internet connection");
      }

      setWeather(data);

      setLoading(false);
    } catch (err) {
      setError("somthing went wrong");
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getWeatherImage = (condition) => {
    switch (condition) {
      case "Clear":
        return "https://cdn-icons-png.flaticon.com/512/869/869869.png";

      case "Clouds":
        return "https://cdn-icons-png.flaticon.com/512/414/414825.png";

      case "Rain":
        return "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";

      case "Drizzle":
        return "https://cdn-icons-png.flaticon.com/512/3075/3075858.png";

      case "Thunderstorm":
        return "https://cdn-icons-png.flaticon.com/512/1146/1146860.png";

      case "Snow":
        return "https://cdn-icons-png.flaticon.com/512/642/642102.png";

      default:
        return "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
    }
  };

  const getBackground = (condition) => {
    switch (condition) {
      case "Clear":
        return "from-orange-400 via-yellow-300 to-orange-500";

      case "Clouds":
        return "from-gray-500 via-gray-400 to-gray-600";

      case "Rain":
        return "from-blue-900 via-blue-700 to-blue-500";

      case "Snow":
        return "from-cyan-200 via-blue-100 to-cyan-300";

      case "Thunderstorm":
        return "from-gray-900 via-gray-800 to-black";

      default:
        return "from-sky-500 via-blue-400 to-sky-700";
    }
  };

  return (
    <div
      className={`min-h-screen flex justify-center items-center bg-gradient-to-br transition-all duration-700
      ${weather?.weather
          ? getBackground(weather.weather[0].main)
          : "from-sky-500 to-blue-700"
        }`}
    >
      <div className="w-[95%] md:w-[420px] backdrop-blur-xl bg-white/20 border border-white/30 rounded-3xl shadow-2xl p-6 text-white">

        {/* Search */}

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full p-3 rounded-xl outline-none bg-white/20 placeholder:text-white border border-white/30"
          />

          <button
            onClick={fetchWeather}
            className="bg-white/20 p-3 rounded-xl hover:bg-white/30 transition"
          >
            <Search />
          </button>
        </div>
        {error && (
          <div className="bg-red-500/20 border border-red-400 text-red-100 p-3 rounded-xl mt-3 text-center">
            {error}
          </div>
        )}

        {/* Loading */}

        {loading && (
          <div className="text-center py-10">
            <h1 className="text-2xl font-bold animate-pulse">
              Loading...
            </h1>
          </div>
        )}

        {/* Weather UI */}

        {weather && weather.main && !loading && (
          <div>

            {/* City */}

            <div className="text-center">
              <h1 className="text-4xl font-bold">
                {weather.name}
              </h1>

              <p className="text-lg opacity-90 mt-1">
                {weather.weather[0].description}
              </p>
            </div>

            {/* Weather Image */}

            <div className="flex justify-center">
              <img
                src={getWeatherImage(weather.weather[0].main)}
                alt="weather"
                className="w-44 h-44 drop-shadow-2xl animate-bounce"
              />
            </div>

            {/* Temp */}

            <div className="text-center -mt-4">
              <h1 className="text-7xl font-bold">
                {Math.round(weather.main.temp)}°
              </h1>

              <p className="text-xl mt-2">
                Feels Like {Math.round(weather.main.feels_like)}°C
              </p>
            </div>

            {/* Details */}

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Droplets />
                  <p>Humidity</p>
                </div>

                <h1 className="text-2xl font-bold mt-2">
                  {weather.main.humidity}%
                </h1>
              </div>

              <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Wind />
                  <p>Wind</p>
                </div>

                <h1 className="text-2xl font-bold mt-2">
                  {weather.wind.speed} km/h
                </h1>
              </div>

              <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Gauge />
                  <p>Pressure</p>
                </div>

                <h1 className="text-2xl font-bold mt-2">
                  {weather.main.pressure}
                </h1>
              </div>

              <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <ThermometerSun />
                  <p>Max Temp</p>
                </div>

                <h1 className="text-2xl font-bold mt-2">
                  {weather.main.temp_max}°C
                </h1>
              </div>
            </div>

            {/* Bottom */}

            <div className="mt-8 text-center opacity-80">
              <p>
                Sunrise:{" "}
                {new Date(
                  weather.sys.sunrise * 1000
                ).toLocaleTimeString()}
              </p>

              <p className="mt-1">
                Sunset:{" "}
                {new Date(
                  weather.sys.sunset * 1000
                ).toLocaleTimeString()}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;