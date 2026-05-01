import { useState } from "react";
import {
  CheckCircle,
  ChevronDown,
  Share2,
  Save,
  History,
  Info,
  Droplet,
  Thermometer,
  Wind,
  Cloud,
} from "lucide-react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { toast } from "sonner";

interface CropOption {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  letter: string;
}

export function Predict() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCrop, setSelectedCrop] = useState<CropOption | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showApplicationDetails, setShowApplicationDetails] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);

  const [soilData, setSoilData] = useState({
    ph: 6.5,
    texture: "Loam",
    nitrogen: 40,
    phosphorus: 30,
    potassium: 30,
    organicMatter: 5,
    moisture: 60,
  });

  const [weatherData, setWeatherData] = useState({
    temperature: 25,
    humidity: 70,
    rainfall: 150,
    windSpeed: 5,
  });

  const crops: CropOption[] = [
    {
      id: "1",
      name: "Corn",
      scientificName: "Zea mays",
      category: "Grain",
      letter: "C",
    },
    {
      id: "2",
      name: "Wheat",
      scientificName: "Triticum aestivum",
      category: "Grain",
      letter: "W",
    },
    {
      id: "3",
      name: "Rice",
      scientificName: "Oryza sativa",
      category: "Grain",
      letter: "R",
    },
    {
      id: "4",
      name: "Tomato",
      scientificName: "Solanum lycopersicum",
      category: "Vegetable",
      letter: "T",
    },
    {
      id: "5",
      name: "Cabbage",
      scientificName: "Brassica oleracea",
      category: "Vegetable",
      letter: "C",
    },
    {
      id: "6",
      name: "Potato",
      scientificName: "Solanum tuberosum",
      category: "Root",
      letter: "P",
    },
    {
      id: "7",
      name: "Carrot",
      scientificName: "Daucus carota",
      category: "Root",
      letter: "C",
    },
  ];

  const filteredCrops = crops.filter(
    (crop) =>
      crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crop.scientificName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const groupedCrops = filteredCrops.reduce(
    (acc, crop) => {
      if (!acc[crop.category]) acc[crop.category] = [];
      acc[crop.category].push(crop);
      return acc;
    },
    {} as Record<string, CropOption[]>,
  );

  const handleCropSelect = (crop: CropOption) => {
    setSelectedCrop(crop);
    setCurrentStep(2);
  };

  const handleContinueToWeather = () => {
    setCurrentStep(3);
  };

  const handleGenerateRecommendation = () => {
    setCurrentStep(4);
  };

  const handleSaveToHistory = () => {
    toast.success("Recommendation saved to history!");
  };

  const handleShare = () => {
    toast.success("Recommendation copied to clipboard!");
  };

  const handleStartNew = () => {
    setCurrentStep(1);
    setSelectedCrop(null);
    setSearchTerm("");
  };

  const steps = [
    { number: 1, label: "Select Crop" },
    { number: 2, label: "Soil Info" },
    { number: 3, label: "Weather" },
    { number: 4, label: "Results" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">
          Get Your Fertilizer Recommendation
        </h1>

        <div className="flex justify-center items-center mb-12 gap-4">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    currentStep >= step.number
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step.number}
                </div>
                <span
                  className={`font-medium ${
                    currentStep >= step.number
                      ? "text-gray-900"
                      : "text-gray-500"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="w-12 h-0.5 bg-gray-300 mx-4"></div>
              )}
            </div>
          ))}
        </div>

        {currentStep === 1 && (
          <Card>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-1 h-6 bg-green-600"></div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Select Your Crop
              </h2>
            </div>

            <div className="mb-6">
              <input
                type="text"
                placeholder="Search for a crop..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border-2 border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {Object.entries(groupedCrops).map(([category, categorycrops]) => (
              <div key={category} className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">
                  {category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categorycrops.map((crop) => (
                    <div
                      key={crop.id}
                      onClick={() => handleCropSelect(crop)}
                      className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 cursor-pointer transition-all"
                    >
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-700 font-bold text-lg">
                          {crop.letter}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {crop.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {crop.scientificName}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Card>
        )}

        {currentStep === 2 && selectedCrop && (
          <Card>
            <div className="flex items-center space-x-2 mb-6">
              <Droplet className="text-green-600" size={24} />
              <h2 className="text-2xl font-semibold text-gray-800">
                Soil Information for {selectedCrop.name}
              </h2>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-2">
                <Info
                  className="text-green-600 flex-shrink-0 mt-0.5"
                  size={18}
                />
                <p className="text-sm text-green-800">
                  Enter the details about your soil conditions. If you don't
                  have exact measurements, you can use our estimation guide
                  below the form.
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-2">
                <Info
                  className="text-amber-600 flex-shrink-0 mt-0.5"
                  size={18}
                />
                <p className="text-sm text-amber-800">
                  <span className="font-semibold">Tip for Grain crops:</span>{" "}
                  Grain crops typically prefer well-drained soils with moderate
                  nitrogen levels.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">
                      Soil pH Level
                    </label>
                    <Info className="text-gray-400" size={16} />
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="10"
                    step="0.1"
                    value={soilData.ph}
                    onChange={(e) =>
                      setSoilData({
                        ...soilData,
                        ph: parseFloat(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Acidic (3.0)</span>
                    <span className="font-semibold">
                      Current: {soilData.ph}
                    </span>
                    <span>Alkaline (10.0)</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">
                      Soil Texture
                    </label>
                    <Info className="text-gray-400" size={16} />
                  </div>
                  <select
                    value={soilData.texture}
                    onChange={(e) =>
                      setSoilData({ ...soilData, texture: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="Loam">Loam</option>
                    <option value="Clay">Clay</option>
                    <option value="Sand">Sand</option>
                    <option value="Silt">Silt</option>
                    <option value="Sandy Loam">Sandy Loam</option>
                    <option value="Clay Loam">Clay Loam</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">
                      Nitrogen Level (mg/kg)
                    </label>
                    <Info className="text-gray-400" size={16} />
                  </div>
                  <input
                    type="number"
                    value={soilData.nitrogen}
                    onChange={(e) =>
                      setSoilData({
                        ...soilData,
                        nitrogen: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">
                      Phosphorus Level (mg/kg)
                    </label>
                    <Info className="text-gray-400" size={16} />
                  </div>
                  <input
                    type="number"
                    value={soilData.phosphorus}
                    onChange={(e) =>
                      setSoilData({
                        ...soilData,
                        phosphorus: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">
                      Potassium Level (mg/kg)
                    </label>
                    <Info className="text-gray-400" size={16} />
                  </div>
                  <input
                    type="number"
                    value={soilData.potassium}
                    onChange={(e) =>
                      setSoilData({
                        ...soilData,
                        potassium: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">
                      Organic Matter (%)
                    </label>
                    <Info className="text-gray-400" size={16} />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    step="0.5"
                    value={soilData.organicMatter}
                    onChange={(e) =>
                      setSoilData({
                        ...soilData,
                        organicMatter: parseFloat(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Low (0%)</span>
                    <span className="font-semibold">
                      Current: {soilData.organicMatter}%
                    </span>
                    <span>High (15%)</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Soil Moisture (%)
                  </label>
                  <Info className="text-gray-400" size={16} />
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={soilData.moisture}
                  onChange={(e) =>
                    setSoilData({
                      ...soilData,
                      moisture: parseInt(e.target.value),
                    })
                  }
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>Dry (0%)</span>
                  <span className="font-semibold">
                    Current: {soilData.moisture}%
                  </span>
                  <span>Wet (100%)</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <Button onClick={handleContinueToWeather} size="lg">
                <CheckCircle size={20} className="mr-2" />
                Continue
              </Button>
            </div>
          </Card>
        )}

        {currentStep === 3 && (
          <Card>
            <div className="flex items-center space-x-2 mb-6">
              <Thermometer className="text-green-600" size={24} />
              <h2 className="text-2xl font-semibold text-gray-800">
                Weather Conditions
              </h2>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-2">
                <Info
                  className="text-green-600 flex-shrink-0 mt-0.5"
                  size={18}
                />
                <p className="text-sm text-green-800">
                  Current weather conditions will be factored into your
                  recommendation. Adjust the values if needed.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Thermometer className="text-red-500" size={18} />
                    <label className="text-sm font-medium text-gray-700">
                      Temperature (°C)
                    </label>
                  </div>
                  <input
                    type="range"
                    min="-10"
                    max="50"
                    step="1"
                    value={weatherData.temperature}
                    onChange={(e) =>
                      setWeatherData({
                        ...weatherData,
                        temperature: parseInt(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Cold (-10°C)</span>
                    <span className="font-semibold">
                      {weatherData.temperature}°C
                    </span>
                    <span>Hot (50°C)</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Droplet className="text-blue-500" size={18} />
                    <label className="text-sm font-medium text-gray-700">
                      Humidity (%)
                    </label>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={weatherData.humidity}
                    onChange={(e) =>
                      setWeatherData({
                        ...weatherData,
                        humidity: parseInt(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Dry (0%)</span>
                    <span className="font-semibold">
                      {weatherData.humidity}%
                    </span>
                    <span>Humid (100%)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Cloud className="text-blue-600" size={18} />
                    <label className="text-sm font-medium text-gray-700">
                      Monthly Rainfall (mm)
                    </label>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    step="10"
                    value={weatherData.rainfall}
                    onChange={(e) =>
                      setWeatherData({
                        ...weatherData,
                        rainfall: parseInt(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Dry (0mm)</span>
                    <span className="font-semibold">
                      {weatherData.rainfall}mm
                    </span>
                    <span>Heavy (500mm)</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Wind className="text-gray-600" size={18} />
                    <label className="text-sm font-medium text-gray-700">
                      Wind Speed (km/h)
                    </label>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="1"
                    value={weatherData.windSpeed}
                    onChange={(e) =>
                      setWeatherData({
                        ...weatherData,
                        windSpeed: parseInt(e.target.value),
                      })
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Calm (0km/h)</span>
                    <span className="font-semibold">
                      {weatherData.windSpeed}km/h
                    </span>
                    <span>Strong (50km/h)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <Button onClick={handleGenerateRecommendation} size="lg">
                Generate Recommendation
              </Button>
            </div>
          </Card>
        )}

        {currentStep === 4 && selectedCrop && (
          <div>
            <div className="flex items-center justify-center space-x-2 mb-8">
              <CheckCircle className="text-green-600" size={32} />
              <h2 className="text-3xl font-bold text-green-600">
                Recommendation Ready!
              </h2>
            </div>

            <div className="bg-green-600 text-white rounded-t-xl p-6 mb-0">
              <h3 className="text-2xl font-bold">
                {selectedCrop.name} Fertilizer Recommendation
              </h3>
              <p className="text-green-100 mt-1">
                Based on your soil and weather conditions
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="rounded-t-none">
                  <div className="flex items-center space-x-2 mb-4">
                    <CheckCircle className="text-green-600" size={20} />
                    <h4 className="font-semibold text-gray-800">
                      Primary Recommendation
                    </h4>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h5 className="text-xl font-bold text-green-800">
                          High Nitrogen Granular Fertilizer (28-0-0)
                        </h5>
                        <p className="text-sm text-green-700 mt-1">
                          250-300 kg/ha
                        </p>
                      </div>
                      <span className="bg-green-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
                        95% Match
                      </span>
                    </div>

                    <div>
                      <p className="font-semibold text-green-800 mb-2">
                        Key Benefits
                      </p>
                      <ul className="space-y-2 text-sm text-green-700">
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          Promotes robust leaf development
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          Enhances protein content in grain
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          Increases overall yield potential
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          Improves plant vigor during early growth stages
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() =>
                        setShowApplicationDetails(!showApplicationDetails)
                      }
                      className="flex items-center justify-between w-full text-left text-gray-700 hover:text-gray-900 transition-colors"
                    >
                      <span className="font-medium">
                        Show Application Details
                      </span>
                      <ChevronDown
                        className={`transition-transform ${showApplicationDetails ? "rotate-180" : ""}`}
                        size={20}
                      />
                    </button>

                    {showApplicationDetails && (
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3 text-sm">
                        <div>
                          <p className="font-semibold text-gray-800">
                            Application Timing:
                          </p>
                          <p className="text-gray-700">
                            Apply during land preparation and top-dress after 30
                            days
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">Method:</p>
                          <p className="text-gray-700">
                            Broadcast application or band placement near seed
                            rows
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            Precautions:
                          </p>
                          <p className="text-gray-700">
                            Avoid application before heavy rainfall to prevent
                            nutrient runoff
                          </p>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => setShowAlternatives(!showAlternatives)}
                      className="flex items-center justify-between w-full text-left text-gray-700 hover:text-gray-900 transition-colors"
                    >
                      <span className="font-medium">
                        Show Alternative Options
                      </span>
                      <ChevronDown
                        className={`transition-transform ${showAlternatives ? "rotate-180" : ""}`}
                        size={20}
                      />
                    </button>

                    {showAlternatives && (
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="border-b border-gray-200 pb-3">
                          <p className="font-semibold text-gray-800">
                            Alternative 1: Balanced NPK (15-15-15)
                          </p>
                          <p className="text-sm text-gray-700 mt-1">
                            200-250 kg/ha - Good for balanced nutrition
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            Alternative 2: Organic Compost
                          </p>
                          <p className="text-sm text-gray-700 mt-1">
                            2-3 tons/ha - Improves soil structure long-term
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </div>

              <div className="lg:col-span-1">
                <Card className="rounded-t-none">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-1 h-6 bg-green-600"></div>
                    <h4 className="font-semibold text-gray-800">
                      Analysis Summary
                    </h4>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        Soil Conditions
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">pH Level:</span>
                          <span className="font-semibold text-gray-900">
                            {soilData.ph}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Texture:</span>
                          <span className="font-semibold text-gray-900">
                            {soilData.texture}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Nitrogen:</span>
                          <span className="font-semibold text-gray-900">
                            {soilData.nitrogen} mg/kg
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Phosphorus:</span>
                          <span className="font-semibold text-gray-900">
                            {soilData.phosphorus} mg/kg
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Potassium:</span>
                          <span className="font-semibold text-gray-900">
                            {soilData.potassium} mg/kg
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        Expected Benefits
                      </p>
                      <div className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Yield Increase</span>
                          <span className="font-semibold text-green-600">
                            14%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{ width: "14%" }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        Expected yield increase compared to no fertilizer
                        application
                      </p>
                    </div>

                    <div className="space-y-2 pt-4">
                      <Button onClick={handleSaveToHistory} className="w-full">
                        <Save size={18} className="mr-2" />
                        Save Recommendation
                      </Button>
                      <Button
                        onClick={handleShare}
                        variant="outline"
                        className="w-full"
                      >
                        <Share2 size={18} className="mr-2" />
                        Share
                      </Button>
                      <Button
                        onClick={handleSaveToHistory}
                        variant="outline"
                        className="w-full"
                      >
                        <History size={18} className="mr-2" />
                        Save to History
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div className="mt-6">
              <Card>
                <p className="text-xs text-gray-500 text-center">
                  This recommendation is based on the information provided and
                  general agricultural principles. Results may vary based on
                  actual field conditions, weather changes, and implementation.
                </p>
              </Card>
            </div>

            <div className="flex justify-center mt-6">
              <Button onClick={handleStartNew} size="lg" variant="primary">
                Generate Another Recommendation
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
