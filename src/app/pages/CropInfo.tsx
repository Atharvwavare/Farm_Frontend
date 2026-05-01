import { useState } from 'react';
import { Search, Sprout, Droplets, Sun, Thermometer } from 'lucide-react';
import { Input } from '../components/Input';
import { Card } from '../components/Card';

interface Crop {
  id: number;
  name: string;
  soil: string;
  season: string;
  temperature: string;
  rainfall: string;
  duration: string;
  image: string;
}

export function CropInfo() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('all');

  const crops: Crop[] = [
    {
      id: 1,
      name: 'Wheat',
      soil: 'Loamy, well-drained',
      season: 'Winter (Rabi)',
      temperature: '10-25°C',
      rainfall: '400-600mm',
      duration: '120-150 days',
      image: '🌾'
    },
    {
      id: 2,
      name: 'Rice',
      soil: 'Clay, water-retentive',
      season: 'Summer (Kharif)',
      temperature: '20-35°C',
      rainfall: '1000-2000mm',
      duration: '90-180 days',
      image: '🌾'
    },
    {
      id: 3,
      name: 'Corn',
      soil: 'Loamy, fertile',
      season: 'Summer (Kharif)',
      temperature: '18-30°C',
      rainfall: '500-800mm',
      duration: '80-120 days',
      image: '🌽'
    },
    {
      id: 4,
      name: 'Cotton',
      soil: 'Black soil, well-drained',
      season: 'Summer (Kharif)',
      temperature: '21-30°C',
      rainfall: '500-1000mm',
      duration: '180-210 days',
      image: '🌼'
    },
    {
      id: 5,
      name: 'Soybean',
      soil: 'Loamy, well-drained',
      season: 'Summer (Kharif)',
      temperature: '20-30°C',
      rainfall: '450-700mm',
      duration: '90-120 days',
      image: '🫘'
    },
    {
      id: 6,
      name: 'Potato',
      soil: 'Sandy loam, loose',
      season: 'Winter (Rabi)',
      temperature: '15-25°C',
      rainfall: '500-700mm',
      duration: '90-120 days',
      image: '🥔'
    },
    {
      id: 7,
      name: 'Tomato',
      soil: 'Loamy, well-drained',
      season: 'All seasons',
      temperature: '20-27°C',
      rainfall: '600-800mm',
      duration: '60-90 days',
      image: '🍅'
    },
    {
      id: 8,
      name: 'Onion',
      soil: 'Loamy, well-drained',
      season: 'Winter (Rabi)',
      temperature: '13-24°C',
      rainfall: '650-750mm',
      duration: '120-150 days',
      image: '🧅'
    },
    {
      id: 9,
      name: 'Sugarcane',
      soil: 'Loamy, well-drained',
      season: 'All seasons',
      temperature: '20-35°C',
      rainfall: '1500-2500mm',
      duration: '12-18 months',
      image: '🎋'
    },
    {
      id: 10,
      name: 'Barley',
      soil: 'Loamy, well-drained',
      season: 'Winter (Rabi)',
      temperature: '12-20°C',
      rainfall: '400-600mm',
      duration: '120-150 days',
      image: '🌾'
    },
    {
      id: 11,
      name: 'Cabbage',
      soil: 'Loamy, rich in organic matter',
      season: 'Winter (Rabi)',
      temperature: '15-20°C',
      rainfall: '600-800mm',
      duration: '90-120 days',
      image: '🥬'
    },
    {
      id: 12,
      name: 'Carrot',
      soil: 'Sandy loam, loose',
      season: 'Winter (Rabi)',
      temperature: '16-20°C',
      rainfall: '600-700mm',
      duration: '90-120 days',
      image: '🥕'
    }
  ];

  const filteredCrops = crops.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeason = selectedSeason === 'all' || crop.season.toLowerCase().includes(selectedSeason.toLowerCase());
    return matchesSearch && matchesSeason;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Crop Information</h1>
          <p className="text-gray-600 mt-2">
            Explore comprehensive database of crop requirements and growing conditions
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search crops..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
          <div>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
            >
              <option value="all">All Seasons</option>
              <option value="rabi">Winter (Rabi)</option>
              <option value="kharif">Summer (Kharif)</option>
              <option value="all seasons">All Seasons</option>
            </select>
          </div>
        </div>

        {filteredCrops.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCrops.map((crop) => (
              <Card key={crop.id} hover>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{crop.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{crop.season}</p>
                  </div>
                  <div className="text-4xl">{crop.image}</div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start">
                    <Sprout className="text-green-600 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs text-gray-600">Soil Type</p>
                      <p className="text-sm text-gray-900">{crop.soil}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Thermometer className="text-red-600 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs text-gray-600">Temperature</p>
                      <p className="text-sm text-gray-900">{crop.temperature}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Droplets className="text-blue-600 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs text-gray-600">Rainfall</p>
                      <p className="text-sm text-gray-900">{crop.rainfall}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Sun className="text-yellow-600 mr-2 mt-0.5 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs text-gray-600">Duration</p>
                      <p className="text-sm text-gray-900">{crop.duration}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <Sprout className="text-gray-400 mx-auto mb-4" size={48} />
            <p className="text-gray-600">No crops found matching your criteria</p>
          </Card>
        )}
      </div>
    </div>
  );
}
