import { useNavigate } from 'react-router-dom';
import { Sprout, Droplet, BookOpen, MessageSquare, History, Settings, TrendingUp, Calendar } from 'lucide-react';
import { Card } from '../components/Card';
import { useAuth } from '../contexts/AuthContext';

export function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      icon: <Sprout className="text-green-600" size={40} />,
      title: 'Crop Recommendation',
      description: 'Get AI-powered crop suggestions based on soil and climate',
      path: '/predict',
      color: 'bg-green-50'
    },
    {
      icon: <Droplet className="text-blue-600" size={40} />,
      title: 'Fertilizer Suggestion',
      description: 'Optimize fertilizer usage with NPK recommendations',
      path: '/predict',
      color: 'bg-blue-50'
    },
    {
      icon: <BookOpen className="text-purple-600" size={40} />,
      title: 'Crop Information',
      description: 'Browse comprehensive crop database and requirements',
      path: '/crop-info',
      color: 'bg-purple-50'
    },
    {
      icon: <MessageSquare className="text-orange-600" size={40} />,
      title: 'AI Chatbot',
      description: '24/7 assistant for agriculture questions',
      path: '/chatbot',
      color: 'bg-orange-50'
    },
    {
      icon: <History className="text-indigo-600" size={40} />,
      title: 'History',
      description: 'View your past predictions and recommendations',
      path: '/history',
      color: 'bg-indigo-50'
    },
    {
      icon: <Settings className="text-gray-600" size={40} />,
      title: user?.isAdmin ? 'Admin Panel' : 'Settings',
      description: user?.isAdmin ? 'Manage crops and system settings' : 'Customize your preferences',
      path: user?.isAdmin ? '/admin' : '/settings',
      color: 'bg-gray-50'
    }
  ];

  const stats = [
    {
      label: 'Predictions Made',
      value: '24',
      icon: <TrendingUp className="text-green-600" size={24} />,
      trend: '+12% this month'
    },
    {
      label: 'Crops Analyzed',
      value: '8',
      icon: <Sprout className="text-green-600" size={24} />,
      trend: '3 new this week'
    },
    {
      label: 'Chat Sessions',
      value: '15',
      icon: <MessageSquare className="text-green-600" size={24} />,
      trend: '5 active today'
    },
    {
      label: 'Days Active',
      value: '42',
      icon: <Calendar className="text-green-600" size={24} />,
      trend: 'Member since Jan 2026'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what you can do with FarmaSuit today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                  <p className="text-xs text-green-600">{stat.trend}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                hover
                onClick={() => navigate(feature.path)}
              >
                <div className={`${feature.color} p-4 rounded-lg inline-block mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Recent Activity
                </h3>
                <div className="space-y-3 mt-4">
                  <div className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                    <span className="text-gray-600">Fertilizer recommendation for wheat - 2 hours ago</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-600">Chatbot session about soil pH - 5 hours ago</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    <span className="text-gray-600">Viewed crop info for rice - 1 day ago</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
