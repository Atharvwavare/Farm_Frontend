import { useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

interface CropData {
  id: number;
  name: string;
  soil: string;
  season: string;
  temperature: string;
  rainfall: string;
  duration: string;
}

export function Admin() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState<CropData | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    soil: '',
    season: '',
    temperature: '',
    rainfall: '',
    duration: ''
  });

  const [crops, setCrops] = useState<CropData[]>([
    {
      id: 1,
      name: 'Wheat',
      soil: 'Loamy, well-drained',
      season: 'Winter (Rabi)',
      temperature: '10-25°C',
      rainfall: '400-600mm',
      duration: '120-150 days'
    },
    {
      id: 2,
      name: 'Rice',
      soil: 'Clay, water-retentive',
      season: 'Summer (Kharif)',
      temperature: '20-35°C',
      rainfall: '1000-2000mm',
      duration: '90-180 days'
    },
    {
      id: 3,
      name: 'Corn',
      soil: 'Loamy, fertile',
      season: 'Summer (Kharif)',
      temperature: '18-30°C',
      rainfall: '500-800mm',
      duration: '80-120 days'
    }
  ]);

  if (!user?.isAdmin) {
    return <Navigate to="/dashboard" />;
  }

  const filteredCrops = crops.filter(crop =>
    crop.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (crop?: CropData) => {
    if (crop) {
      setEditingCrop(crop);
      setFormData({
        name: crop.name,
        soil: crop.soil,
        season: crop.season,
        temperature: crop.temperature,
        rainfall: crop.rainfall,
        duration: crop.duration
      });
    } else {
      setEditingCrop(null);
      setFormData({
        name: '',
        soil: '',
        season: '',
        temperature: '',
        rainfall: '',
        duration: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCrop(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingCrop) {
      setCrops(crops.map(crop =>
        crop.id === editingCrop.id
          ? { ...crop, ...formData }
          : crop
      ));
      toast.success('Crop updated successfully');
    } else {
      const newCrop: CropData = {
        id: Math.max(...crops.map(c => c.id), 0) + 1,
        ...formData
      };
      setCrops([...crops, newCrop]);
      toast.success('Crop added successfully');
    }

    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this crop?')) {
      setCrops(crops.filter(crop => crop.id !== id));
      toast.success('Crop deleted successfully');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600 mt-2">Manage crops and system settings</p>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <Plus size={20} className="mr-2" />
            Add Crop
          </Button>
        </div>

        <Card className="mb-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search crops..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="text-sm text-gray-600">
              Total Crops: <span className="font-semibold text-gray-900">{crops.length}</span>
            </div>
          </div>
        </Card>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Soil Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Season</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Temperature</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Rainfall</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Duration</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCrops.map((crop) => (
                  <tr key={crop.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{crop.name}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{crop.soil}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{crop.season}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{crop.temperature}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{crop.rainfall}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{crop.duration}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleOpenModal(crop)}
                          className="text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(crop.id)}
                          className="text-red-600 hover:text-red-700 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingCrop ? 'Edit Crop' : 'Add New Crop'}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Crop Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              label="Soil Type"
              value={formData.soil}
              onChange={(e) => setFormData({ ...formData, soil: e.target.value })}
              required
            />
            <Input
              label="Season"
              value={formData.season}
              onChange={(e) => setFormData({ ...formData, season: e.target.value })}
              required
            />
            <Input
              label="Temperature Range"
              placeholder="e.g., 20-30°C"
              value={formData.temperature}
              onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
              required
            />
            <Input
              label="Rainfall Range"
              placeholder="e.g., 500-800mm"
              value={formData.rainfall}
              onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
              required
            />
            <Input
              label="Growth Duration"
              placeholder="e.g., 90-120 days"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              required
            />
            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                {editingCrop ? 'Update' : 'Add'} Crop
              </Button>
              <Button type="button" variant="outline" onClick={handleCloseModal} className="flex-1">
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
