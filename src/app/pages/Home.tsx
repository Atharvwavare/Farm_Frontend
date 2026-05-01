import { Link } from 'react-router-dom';
import { Sprout, Brain, TrendingUp, MessageSquare, CheckCircle, Users } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function Home() {
  const features = [
    {
      icon: <Sprout className="text-green-600" size={32} />,
      title: 'Crop Recommendations',
      description: 'Get AI-powered suggestions for the best crops based on your soil and climate conditions.'
    },
    {
      icon: <Brain className="text-green-600" size={32} />,
      title: 'Smart Fertilizer Advisor',
      description: 'Optimize your fertilizer usage with personalized NPK recommendations.'
    },
    {
      icon: <TrendingUp className="text-green-600" size={32} />,
      title: 'Crop Information',
      description: 'Access comprehensive database of crop requirements and growing conditions.'
    },
    {
      icon: <MessageSquare className="text-green-600" size={32} />,
      title: 'AI Chatbot',
      description: '24/7 AI assistant to answer all your agriculture-related questions.'
    }
  ];

  const testimonials = [
    {
      name: 'John Smith',
      role: 'Farmer, Iowa',
      content: 'FarmaSuit increased my crop yield by 30%. The AI recommendations are incredibly accurate!',
      avatar: 'JS'
    },
    {
      name: 'Maria Garcia',
      role: 'Agricultural Consultant',
      content: 'This platform has transformed how I advise my clients. The data insights are invaluable.',
      avatar: 'MG'
    },
    {
      name: 'David Chen',
      role: 'Organic Farm Owner',
      content: 'The fertilizer recommendations helped me reduce costs while maintaining quality.',
      avatar: 'DC'
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Grow Smarter with AI
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Harness the power of artificial intelligence to optimize your farming decisions.
            Get personalized crop recommendations, fertilizer suggestions, and expert advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to make informed agricultural decisions
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} hover>
              <div className="mb-4">{feature.icon}</div>
              <h3 className="font-semibold text-lg text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-green-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="flex items-center justify-center mb-2">
                <Users size={40} />
              </div>
              <p className="text-4xl font-bold mb-2">10,000+</p>
              <p className="text-green-100">Active Farmers</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <CheckCircle size={40} />
              </div>
              <p className="text-4xl font-bold mb-2">95%</p>
              <p className="text-green-100">Accuracy Rate</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <TrendingUp size={40} />
              </div>
              <p className="text-4xl font-bold mb-2">30%</p>
              <p className="text-green-100">Avg. Yield Increase</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Farmers Say</h2>
          <p className="text-lg text-gray-600">Join thousands of satisfied users</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-600 font-bold">{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"{testimonial.content}"</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-green-600 to-green-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-lg text-green-100 mb-8">
            Start making data-driven decisions today with FarmaSuit
          </p>
          <Link to="/register">
            <Button variant="secondary" size="lg">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
