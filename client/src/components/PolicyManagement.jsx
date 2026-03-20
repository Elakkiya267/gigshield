import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const PolicyManagement = () => {
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Mock policy data
  const activePolicies = [
    {
      id: 'POL001',
      workerName: 'Raj Kumar',
      city: 'Mumbai',
      coverageLevel: 'Standard',
      weeklyPremium: 73,
      coverageHours: 6,
      maxPayout: 450,
      startDate: '2024-03-01',
      status: 'active',
      workZones: ['Dadar', 'Andheri', 'Bandra'],
      claimsThisMonth: 2,
      totalClaims: 5
    },
    {
      id: 'POL002',
      workerName: 'Amit Singh',
      city: 'Pune',
      coverageLevel: 'Premium',
      weeklyPremium: 63,
      coverageHours: 8,
      maxPayout: 600,
      startDate: '2024-02-15',
      status: 'active',
      workZones: ['Koregaon Park', 'Camp', 'Kothrud'],
      claimsThisMonth: 1,
      totalClaims: 3
    },
    {
      id: 'POL003',
      workerName: 'Priya Patel',
      city: 'Bangalore',
      coverageLevel: 'Basic',
      weeklyPremium: 47,
      coverageHours: 4,
      maxPayout: 300,
      startDate: '2024-03-10',
      status: 'active',
      workZones: ['Indiranagar', 'Koramangala'],
      claimsThisMonth: 0,
      totalClaims: 1
    }
  ];

  const weeklyRevenue = [
    { week: 'W1', revenue: 4500, policies: 65 },
    { week: 'W2', revenue: 5200, policies: 72 },
    { week: 'W3', revenue: 5800, policies: 78 },
    { week: 'W4', revenue: 6200, policies: 82 },
    { week: 'W5', revenue: 6800, policies: 89 },
    { week: 'W6', revenue: 7200, policies: 94 }
  ];

  const cityDistribution = [
    { city: 'Mumbai', policies: 35, avgPremium: 73, revenue: 2555 },
    { city: 'Pune', policies: 28, avgPremium: 63, revenue: 1764 },
    { city: 'Bangalore', policies: 20, avgPremium: 47, revenue: 940 },
    { city: 'Delhi', policies: 8, avgPremium: 71, revenue: 568 },
    { city: 'Hyderabad', policies: 3, avgPremium: 59, revenue: 177 }
  ];

  const coverageDistribution = [
    { level: 'Basic', policies: 25, premium: 50, percentage: 27 },
    { level: 'Standard', policies: 45, premium: 75, percentage: 48 },
    { level: 'Premium', policies: 24, premium: 100, percentage: 25 }
  ];

  const getStatusColor = (status) => {
    return status === 'active' ? 'text-green-400' : 'text-red-400';
  };

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-900 text-green-300' 
      : 'bg-red-900 text-red-300';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Policy Management</h2>
          <p className="text-gray-300">Manage insurance policies and weekly pricing</p>
        </div>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="btn-primary"
        >
          Create New Policy
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Active Policies</h3>
          <p className="text-2xl font-bold text-white">94</p>
          <p className="text-xs text-green-400">+12 this week</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Weekly Revenue</h3>
          <p className="text-2xl font-bold text-white">₹7,200</p>
          <p className="text-xs text-green-400">+5.9% growth</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Avg Premium</h3>
          <p className="text-2xl font-bold text-white">₹65</p>
          <p className="text-xs text-gray-400">Per policy/week</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Loss Ratio</h3>
          <p className="text-2xl font-bold text-white">68%</p>
          <p className="text-xs text-yellow-400">Within target</p>
        </div>
      </div>

      {/* Revenue Trends */}
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-4">Weekly Revenue Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="week" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#10B981" 
              strokeWidth={2}
              name="Revenue (₹)"
              dot={{ fill: '#10B981' }}
            />
            <Line 
              type="monotone" 
              dataKey="policies" 
              stroke="#3B82F6" 
              strokeWidth={2}
              name="Active Policies"
              dot={{ fill: '#3B82F6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* City Distribution */}
        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-4">City-wise Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={cityDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="city" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Legend />
              <Bar dataKey="policies" fill="#8B5CF6" name="Policies" />
              <Bar dataKey="revenue" fill="#F59E0B" name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Coverage Level Distribution */}
        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-4">Coverage Level Distribution</h3>
          <div className="space-y-4">
            {coverageDistribution.map((level) => (
              <div key={level.level} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{level.level}</span>
                  <span className="text-gray-400">{level.policies} policies ({level.percentage}%)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-dark-600 rounded-full h-2">
                    <div 
                      className="bg-brand-500 h-2 rounded-full"
                      style={{ width: `${level.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-brand-400 font-semibold">₹{level.premium}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Policies Table */}
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-4">Active Policies</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Policy ID</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Worker</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">City</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Coverage</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Weekly Premium</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Max Payout</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Claims</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activePolicies.map((policy) => (
                <tr key={policy.id} className="border-b border-dark-600 hover:bg-dark-700">
                  <td className="py-3 px-4 text-white font-mono">{policy.id}</td>
                  <td className="py-3 px-4 text-white">{policy.workerName}</td>
                  <td className="py-3 px-4 text-white">{policy.city}</td>
                  <td className="py-3 px-4 text-white">{policy.coverageLevel}</td>
                  <td className="py-3 px-4 text-brand-400 font-semibold">₹{policy.weeklyPremium}</td>
                  <td className="py-3 px-4 text-white">₹{policy.maxPayout}</td>
                  <td className="py-3 px-4 text-white">{policy.claimsThisMonth}/{policy.totalClaims}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusBadge(policy.status)}`}>
                      {policy.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button 
                      onClick={() => setSelectedPolicy(policy)}
                      className="text-brand-400 hover:text-brand-300 mr-3"
                    >
                      View
                    </button>
                    <button className="text-gray-400 hover:text-gray-300">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Weekly Pricing Model */}
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-4">Weekly Pricing Model</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-dark-700 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-3">Basic Coverage</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Weekly Premium</span>
                <span className="text-brand-400 font-bold">₹50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Coverage Hours</span>
                <span className="text-white">4 hours/week</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Hourly Payout</span>
                <span className="text-white">₹75</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Max Weekly Payout</span>
                <span className="text-white font-semibold">₹300</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-700 rounded-lg p-4 border-l-4 border-brand-500">
            <h4 className="text-lg font-semibold text-white mb-3">Standard Coverage</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Weekly Premium</span>
                <span className="text-brand-400 font-bold">₹75</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Coverage Hours</span>
                <span className="text-white">6 hours/week</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Hourly Payout</span>
                <span className="text-white">₹75</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Max Weekly Payout</span>
                <span className="text-white font-semibold">₹450</span>
              </div>
            </div>
            <div className="mt-3">
              <span className="text-xs bg-brand-900 text-brand-300 px-2 py-1 rounded">Most Popular</span>
            </div>
          </div>

          <div className="bg-dark-700 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-3">Premium Coverage</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Weekly Premium</span>
                <span className="text-brand-400 font-bold">₹100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Coverage Hours</span>
                <span className="text-white">8 hours/week</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Hourly Payout</span>
                <span className="text-white">₹75</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Max Weekly Payout</span>
                <span className="text-white font-semibold">₹600</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Detail Modal */}
      {selectedPolicy && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="card max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-white">Policy Details</h3>
              <button 
                onClick={() => setSelectedPolicy(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Policy ID</p>
                  <p className="text-white font-mono">{selectedPolicy.id}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Worker Name</p>
                  <p className="text-white">{selectedPolicy.workerName}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">City</p>
                  <p className="text-white">{selectedPolicy.city}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Coverage Level</p>
                  <p className="text-white">{selectedPolicy.coverageLevel}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Weekly Premium</p>
                  <p className="text-brand-400 font-bold">₹{selectedPolicy.weeklyPremium}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Coverage Hours</p>
                  <p className="text-white">{selectedPolicy.coverageHours} hours</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Max Payout</p>
                  <p className="text-white">₹{selectedPolicy.maxPayout}</p>
                </div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-2">Work Zones</p>
                <div className="flex flex-wrap gap-2">
                  {selectedPolicy.workZones.map((zone, index) => (
                    <span key={index} className="bg-dark-600 text-gray-300 px-3 py-1 rounded-full text-sm">
                      {zone}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Claims This Month</p>
                  <p className="text-white">{selectedPolicy.claimsThisMonth}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Total Claims</p>
                  <p className="text-white">{selectedPolicy.totalClaims}</p>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button className="btn-primary">Edit Policy</button>
                <button className="btn-secondary">View Claims</button>
                <button className="btn-secondary">Cancel Policy</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PolicyManagement;
