import { useState } from 'react';
import { Calendar, Sprout, Droplet, Filter, Download } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface HistoryItem {
  id: number;
  type: 'crop' | 'fertilizer';
  crop: string;
  result: string;
  details: string;
  date: Date;
  npk?: { n: number; p: number; k: number };
}

export function History() {
  const [filterType, setFilterType] = useState<'all' | 'crop' | 'fertilizer'>('all');

  const historyData: HistoryItem[] = [
    {
      id: 1,
      type: 'fertilizer',
      crop: 'Wheat',
      result: 'High Nitrogen Fertilizer (Urea 46-0-0)',
      details: 'Apply urea at 100 kg/hectare during land preparation',
      date: new Date(Date.now() - 7200000),
      npk: { n: 35, p: 45, k: 50 }
    },
    {
      id: 2,
      type: 'crop',
      crop: 'Multiple',
      result: 'Rice, Wheat, Corn',
      details: 'Recommended based on soil NPK and climate conditions',
      date: new Date(Date.now() - 86400000)
    },
    {
      id: 3,
      type: 'fertilizer',
      crop: 'Rice',
      result: 'Balanced NPK (10-10-10)',
      details: 'Soil has balanced nutrient levels',
      date: new Date(Date.now() - 172800000),
      npk: { n: 50, p: 40, k: 45 }
    },
    {
      id: 4,
      type: 'fertilizer',
      crop: 'Corn',
      result: 'Phosphorus-Rich Fertilizer (DAP 18-46-0)',
      details: 'Apply DAP at 80 kg/hectare',
      date: new Date(Date.now() - 259200000),
      npk: { n: 60, p: 25, k: 55 }
    },
    {
      id: 5,
      type: 'crop',
      crop: 'Multiple',
      result: 'Potato, Wheat, Barley',
      details: 'Best suited for winter season cultivation',
      date: new Date(Date.now() - 345600000)
    },
    {
      id: 6,
      type: 'fertilizer',
      crop: 'Cotton',
      result: 'Potassium Fertilizer (MOP 0-0-60)',
      details: 'Apply MOP at 60 kg/hectare',
      date: new Date(Date.now() - 432000000),
      npk: { n: 55, p: 50, k: 20 }
    },
    {
      id: 7,
      type: 'crop',
      crop: 'Multiple',
      result: 'Soybean, Rice, Cotton',
      details: 'Summer (Kharif) season recommendations',
      date: new Date(Date.now() - 518400000)
    },
    {
      id: 8,
      type: 'fertilizer',
      crop: 'Soybean',
      result: 'Balanced NPK (10-10-10)',
      details: 'Optimal nutrient balance detected',
      date: new Date(Date.now() - 604800000),
      npk: { n: 48, p: 42, k: 46 }
    }
  ];

  const filteredHistory = historyData.filter(item =>
    filterType === 'all' || item.type === filterType
  );

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Prediction History</h1>
            <p className="text-gray-600 mt-2">
              View and manage your past predictions and recommendations
            </p>
          </div>
          <Button variant="outline">
            <Download size={20} className="mr-2" />
            Export
          </Button>
        </div>

        <Card className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Filter by type:</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterType === 'all' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterType('all')}
              >
                All ({historyData.length})
              </Button>
              <Button
                variant={filterType === 'fertilizer' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterType('fertilizer')}
              >
                Fertilizer ({historyData.filter(i => i.type === 'fertilizer').length})
              </Button>
              <Button
                variant={filterType === 'crop' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilterType('crop')}
              >
                Crop ({historyData.filter(i => i.type === 'crop').length})
              </Button>
            </div>
          </div>
        </Card>

        {filteredHistory.length > 0 ? (
          <div className="space-y-4">
            {filteredHistory.map((item) => (
              <Card key={item.id} hover>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`p-3 rounded-lg ${
                      item.type === 'fertilizer'
                        ? 'bg-blue-50'
                        : 'bg-green-50'
                    }`}>
                      {item.type === 'fertilizer' ? (
                        <Droplet className="text-blue-600" size={24} />
                      ) : (
                        <Sprout className="text-green-600" size={24} />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          item.type === 'fertilizer'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {item.type === 'fertilizer' ? 'Fertilizer' : 'Crop Recommendation'}
                        </span>
                        <span className="text-sm text-gray-600">for {item.crop}</span>
                      </div>

                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.result}
                      </h3>

                      <p className="text-sm text-gray-600 mb-3">
                        {item.details}
                      </p>

                      {item.npk && (
                        <div className="flex gap-3">
                          <div className="bg-gray-50 px-3 py-1 rounded">
                            <span className="text-xs text-gray-600">N: </span>
                            <span className="text-sm font-semibold text-gray-900">{item.npk.n}</span>
                          </div>
                          <div className="bg-gray-50 px-3 py-1 rounded">
                            <span className="text-xs text-gray-600">P: </span>
                            <span className="text-sm font-semibold text-gray-900">{item.npk.p}</span>
                          </div>
                          <div className="bg-gray-50 px-3 py-1 rounded">
                            <span className="text-xs text-gray-600">K: </span>
                            <span className="text-sm font-semibold text-gray-900">{item.npk.k}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center text-sm text-gray-500 ml-4">
                    <Calendar size={16} className="mr-1" />
                    {formatDate(item.date)}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <Sprout className="text-gray-400 mx-auto mb-4" size={48} />
            <p className="text-gray-600">No predictions found for this filter</p>
          </Card>
        )}
      </div>
    </div>
  );
}
