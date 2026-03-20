import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const RiskAssessment = () => {
  // Mock data for risk visualization
  const weeklyRiskData = [
    { day: 'Mon', risk: 15, claims: 2 },
    { day: 'Tue', risk: 25, claims: 3 },
    { day: 'Wed', risk: 35, claims: 5 },
    { day: 'Thu', risk: 45, claims: 7 },
    { day: 'Fri', risk: 55, claims: 8 },
    { day: 'Sat', risk: 65, claims: 12 },
    { day: 'Sun', risk: 40, claims: 6 }
  ];

  const monthlyTrends = [
    { month: 'Jan', premium: 65, payout: 180, risk: 28 },
    { month: 'Feb', premium: 68, payout: 220, risk: 32 },
    { month: 'Mar', premium: 72, payout: 150, risk: 21 },
    { month: 'Apr', premium: 75, payout: 280, risk: 37 },
    { month: 'May', premium: 78, payout: 320, risk: 41 },
    { month: 'Jun', premium: 82, payout: 450, risk: 55 }
  ];

  const disruptionTypes = [
    { name: 'Heavy Rain', value: 35, color: '#3B82F6' },
    { name: 'Extreme Heat', value: 25, color: '#EF4444' },
    { name: 'Air Pollution', value: 20, color: '#8B5CF6' },
    { name: 'Thunderstorms', value: 15, color: '#F59E0B' },
    { name: 'Social', value: 5, color: '#10B981' }
  ];

  const cityRiskLevels = [
    { city: 'Mumbai', risk: 85, color: '#EF4444' },
    { city: 'Delhi', risk: 78, color: '#F59E0B' },
    { city: 'Pune', risk: 65, color: '#F59E0B' },
    { city: 'Hyderabad', risk: 58, color: '#10B981' },
    { city: 'Bangalore', risk: 42, color: '#10B981' }
  ];

  const getRiskColor = (risk) => {
    if (risk >= 70) return '#EF4444';
    if (risk >= 50) return '#F59E0B';
    return '#10B981';
  };

  const getRiskLabel = (risk) => {
    if (risk >= 70) return 'High Risk';
    if (risk >= 50) return 'Medium Risk';
    return 'Low Risk';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Risk Assessment Dashboard</h2>
        <p className="text-gray-300">AI-powered risk analysis and predictions</p>
      </div>

      {/* Current Risk Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Current Risk Level</h3>
            <div className={`w-3 h-3 rounded-full bg-${getRiskColor(65) === '#EF4444' ? 'red' : getRiskColor(65) === '#F59E0B' ? 'yellow' : 'green'}-500`}></div>
          </div>
          <p className="text-3xl font-bold text-white mb-2">65%</p>
          <p className={`text-sm ${getRiskColor(65) === '#EF4444' ? 'text-red-400' : getRiskColor(65) === '#F59E0B' ? 'text-yellow-400' : 'text-green-400'}`}>
            {getRiskLabel(65)}
          </p>
          <p className="text-xs text-gray-400 mt-2">Based on weather patterns and historical data</p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">Weekly Claims</h3>
          <p className="text-3xl font-bold text-white mb-2">43</p>
          <p className="text-sm text-gray-300">+12% from last week</p>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Processed</span>
              <span>38/43</span>
            </div>
            <div className="w-full bg-dark-600 rounded-full h-2">
              <div className="bg-brand-500 h-2 rounded-full" style={{ width: '88%' }}></div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">AI Accuracy</h3>
          <p className="text-3xl font-bold text-white mb-2">94.2%</p>
          <p className="text-sm text-gray-300">Prediction accuracy</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div className="text-center">
              <p className="text-green-400 font-semibold">True Pos</p>
              <p className="text-gray-400">89%</p>
            </div>
            <div className="text-center">
              <p className="text-blue-400 font-semibold">True Neg</p>
              <p className="text-gray-400">97%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Risk Pattern */}
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-4">Weekly Risk Pattern</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyRiskData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="risk" 
              stroke="#F59E0B" 
              strokeWidth={2}
              name="Risk Level (%)"
              dot={{ fill: '#F59E0B' }}
            />
            <Line 
              type="monotone" 
              dataKey="claims" 
              stroke="#3B82F6" 
              strokeWidth={2}
              name="Claims Count"
              dot={{ fill: '#3B82F6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-4">Monthly Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Legend />
              <Bar dataKey="premium" fill="#10B981" name="Avg Premium" />
              <Bar dataKey="payout" fill="#EF4444" name="Total Payout" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Disruption Types */}
        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-4">Disruption Types</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={disruptionTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {disruptionTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* City Risk Comparison */}
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-4">City Risk Comparison</h3>
        <div className="space-y-3">
          {cityRiskLevels.map((city, index) => (
            <div key={city.city} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-white font-medium w-20">{city.city}</span>
                <div className="flex-1 bg-dark-600 rounded-full h-3 max-w-xs">
                  <div 
                    className="h-3 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${city.risk}%`,
                      backgroundColor: city.color
                    }}
                  ></div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-white font-semibold">{city.risk}%</span>
                <p className={`text-xs ${
                  city.color === '#EF4444' ? 'text-red-400' : 
                  city.color === '#F59E0B' ? 'text-yellow-400' : 'text-green-400'
                }`}>
                  {getRiskLabel(city.risk)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-4">AI Insights & Predictions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-dark-700 rounded-lg p-4 border-l-4 border-yellow-500">
            <h4 className="text-yellow-400 font-semibold mb-2">⚠️ Weather Alert</h4>
            <p className="text-gray-300 text-sm">Heavy rainfall expected in Mumbai and Pune next 48 hours. Risk level may increase by 15-20%.</p>
          </div>
          <div className="bg-dark-700 rounded-lg p-4 border-l-4 border-blue-500">
            <h4 className="text-blue-400 font-semibold mb-2">📊 Trend Analysis</h4>
            <p className="text-gray-300 text-sm">Claims frequency increasing by 8% weekly. Consider adjusting premium rates for high-risk zones.</p>
          </div>
          <div className="bg-dark-700 rounded-lg p-4 border-l-4 border-green-500">
            <h4 className="text-green-400 font-semibold mb-2">✅ Model Performance</h4>
            <p className="text-gray-300 text-sm">AI model accuracy improved to 94.2%. False positive rate reduced by 3%.</p>
          </div>
          <div className="bg-dark-700 rounded-lg p-4 border-l-4 border-purple-500">
            <h4 className="text-purple-400 font-semibold mb-2">🎯 Recommendation</h4>
            <p className="text-gray-300 text-sm">Expand coverage to Hyderabad. Low risk profile with high market potential.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;
