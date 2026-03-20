import React, { useState } from 'react';
import { calculatePremium } from '../utils/api';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    city: '',
    workZones: [],
    workHours: { start: '09:00', end: '19:00' },
    platform: '',
    experience: '',
    weeklyIncome: '',
    coverageLevel: 'standard'
  });
  const [premium, setPremium] = useState(null);
  const [loading, setLoading] = useState(false);

  const cities = [
    { name: 'Mumbai', riskLevel: 'high', basePremium: 73 },
    { name: 'Pune', riskLevel: 'medium', basePremium: 63 },
    { name: 'Bangalore', riskLevel: 'low', basePremium: 47 },
    { name: 'Delhi', riskLevel: 'high', basePremium: 71 },
    { name: 'Hyderabad', riskLevel: 'medium', basePremium: 59 }
  ];

  const workZones = {
    'Mumbai': ['Dadar', 'Andheri', 'Bandra', 'Goregaon', 'Powai', 'BKC'],
    'Pune': ['Koregaon Park', 'Camp', 'Kothrud', 'Hinjewadi', 'Baner'],
    'Bangalore': ['Indiranagar', 'Koramangala', 'Whitefield', 'HSR Layout', 'Jayanagar'],
    'Delhi': ['Connaught Place', 'Khan Market', 'Hauz Khas', 'Saket', 'Dwarka'],
    'Hyderabad': ['Banjara Hills', 'Jubilee Hills', 'Gachibowli', 'Madhapur', 'Secunderabad']
  };

  const platforms = ['Swiggy', 'Zomato', 'Blinkit', 'Zepto', 'Amazon Fresh', 'BigBasket'];

  const coverageLevels = [
    { id: 'basic', name: 'Basic', hours: 4, price: 50, payout: 300 },
    { id: 'standard', name: 'Standard', hours: 6, price: 75, payout: 450 },
    { id: 'premium', name: 'Premium', hours: 8, price: 100, payout: 600 }
  ];

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleWorkZone = (zone) => {
    setFormData(prev => ({
      ...prev,
      workZones: prev.workZones.includes(zone)
        ? prev.workZones.filter(z => z !== zone)
        : [...prev.workZones, zone]
    }));
  };

  const calculateWeeklyPremium = async () => {
    setLoading(true);
    const cityData = cities.find(c => c.name === formData.city);
    const coverage = coverageLevels.find(c => c.id === formData.coverageLevel);
    
    // Simulate API call
    setTimeout(() => {
      let calculatedPremium = coverage.price;
      
      // Add city risk factor
      if (cityData.riskLevel === 'high') calculatedPremium += 15;
      else if (cityData.riskLevel === 'medium') calculatedPremium += 5;
      
      // Experience discount
      if (formData.experience === '2+') calculatedPremium -= 3;
      
      // Work zone discount (more zones = more reliable)
      if (formData.workZones.length > 3) calculatedPremium -= 2;
      
      setPremium(calculatedPremium);
      setLoading(false);
    }, 1500);
  };

  const handleNext = () => {
    if (step === 4) {
      calculateWeeklyPremium();
      setStep(5);
    } else {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleComplete = () => {
    onComplete && onComplete({ ...formData, premium });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to GigShield!</h2>
              <p className="text-gray-300">Protect your income from weather disruptions</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="input"
                  placeholder="Enter your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => updateFormData('age', e.target.value)}
                  className="input"
                  placeholder="Enter your age"
                  min="18"
                  max="60"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className="input"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Work Details</h2>
              <p className="text-gray-300">Tell us about your delivery work</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Primary Platform</label>
                <select
                  value={formData.platform}
                  onChange={(e) => updateFormData('platform', e.target.value)}
                  className="input"
                >
                  <option value="">Select your platform</option>
                  {platforms.map(platform => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Experience</label>
                <select
                  value={formData.experience}
                  onChange={(e) => updateFormData('experience', e.target.value)}
                  className="input"
                >
                  <option value="">Select experience</option>
                  <option value="0-1">0-1 years</option>
                  <option value="1-2">1-2 years</option>
                  <option value="2+">2+ years</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Average Weekly Income</label>
                <input
                  type="number"
                  value={formData.weeklyIncome}
                  onChange={(e) => updateFormData('weeklyIncome', e.target.value)}
                  className="input"
                  placeholder="Enter weekly income (₹)"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Work Start Time</label>
                  <input
                    type="time"
                    value={formData.workHours.start}
                    onChange={(e) => updateFormData('workHours', { ...formData.workHours, start: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Work End Time</label>
                  <input
                    type="time"
                    value={formData.workHours.end}
                    onChange={(e) => updateFormData('workHours', { ...formData.workHours, end: e.target.value })}
                    className="input"
                  />
                </div>
              </div>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Select Your City</h2>
              <p className="text-gray-300">Choose your primary work city</p>
            </div>
            
            <div className="space-y-3">
              {cities.map(city => (
                <div
                  key={city.name}
                  onClick={() => updateFormData('city', city.name)}
                  className={`card p-4 cursor-pointer transition-all ${
                    formData.city === city.name ? 'border-brand-500 bg-dark-600' : 'hover:bg-dark-700'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{city.name}</h3>
                      <p className="text-sm text-gray-400">
                        Risk Level: <span className={`font-medium ${
                          city.riskLevel === 'high' ? 'text-red-400' : 
                          city.riskLevel === 'medium' ? 'text-yellow-400' : 'text-green-400'
                        }`}>{city.riskLevel.toUpperCase()}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Base Premium</p>
                      <p className="text-lg font-bold text-brand-400">₹{city.basePremium}/week</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Select Work Zones</h2>
              <p className="text-gray-300">Choose areas where you typically deliver</p>
            </div>
            
            <div className="space-y-3">
              {workZones[formData.city]?.map(zone => (
                <div
                  key={zone}
                  onClick={() => toggleWorkZone(zone)}
                  className={`card p-3 cursor-pointer transition-all ${
                    formData.workZones.includes(zone) ? 'border-brand-500 bg-dark-600' : 'hover:bg-dark-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white">{zone}</span>
                    <div className={`w-5 h-5 rounded-full border-2 ${
                      formData.workZones.includes(zone) 
                        ? 'bg-brand-500 border-brand-500' 
                        : 'border-gray-500'
                    }`}>
                      {formData.workZones.includes(zone) && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-sm text-gray-400">
              Selected: {formData.workZones.length} zones
            </div>
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Choose Coverage Level</h2>
              <p className="text-gray-300">Select how many hours of income loss to cover per week</p>
            </div>
            
            <div className="space-y-3">
              {coverageLevels.map(coverage => (
                <div
                  key={coverage.id}
                  onClick={() => updateFormData('coverageLevel', coverage.id)}
                  className={`card p-4 cursor-pointer transition-all ${
                    formData.coverageLevel === coverage.id ? 'border-brand-500 bg-dark-600' : 'hover:bg-dark-700'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{coverage.name}</h3>
                      <p className="text-sm text-gray-400">Covers up to {coverage.hours} hours/week</p>
                      <p className="text-sm text-gray-400">Payout: ₹{coverage.payout}/hour</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Weekly Premium</p>
                      <p className="text-2xl font-bold text-brand-400">₹{coverage.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 6:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Your Premium Quote</h2>
              <p className="text-gray-300">Based on your profile and work details</p>
            </div>
            
            {loading ? (
              <div className="card p-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500 mx-auto mb-4"></div>
                <p className="text-gray-300">Calculating your premium...</p>
              </div>
            ) : premium !== null ? (
              <div className="space-y-4">
                <div className="card p-6">
                  <div className="text-center mb-6">
                    <p className="text-gray-400 mb-2">Your Weekly Premium</p>
                    <p className="text-5xl font-bold text-brand-400">₹{premium}</p>
                    <p className="text-gray-400 mt-2">Auto-debited every Monday</p>
                  </div>
                  
                  <div className="border-t border-dark-500 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Base Coverage</span>
                      <span className="text-white">₹{coverageLevels.find(c => c.id === formData.coverageLevel)?.price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">City Risk Adjustment</span>
                      <span className="text-white">
                        +₹{cities.find(c => c.name === formData.city)?.riskLevel === 'high' ? 15 : 
                            cities.find(c => c.name === formData.city)?.riskLevel === 'medium' ? 5 : 0}
                      </span>
                    </div>
                    {formData.experience === '2+' && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Experience Discount</span>
                        <span className="text-green-400">-₹3</span>
                      </div>
                    )}
                    {formData.workZones.length > 3 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Multi-Zone Discount</span>
                        <span className="text-green-400">-₹2</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="card p-4">
                  <h3 className="text-lg font-semibold text-white mb-3">Coverage Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Coverage Hours</span>
                      <span className="text-white">{coverageLevels.find(c => c.id === formData.coverageLevel)?.hours} hours/week</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Max Payout</span>
                      <span className="text-white">₹{coverageLevels.find(c => c.id === formData.coverageLevel)?.payout}/week</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Work Zones</span>
                      <span className="text-white">{formData.workZones.length} areas</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 1 ? 'bg-brand-500 text-white' : 'bg-dark-600 text-gray-400'
              }`}>1</div>
              <div className={`h-1 w-8 ${step >= 2 ? 'bg-brand-500' : 'bg-dark-600'}`}></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 2 ? 'bg-brand-500 text-white' : 'bg-dark-600 text-gray-400'
              }`}>2</div>
              <div className={`h-1 w-8 ${step >= 3 ? 'bg-brand-500' : 'bg-dark-600'}`}></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 3 ? 'bg-brand-500 text-white' : 'bg-dark-600 text-gray-400'
              }`}>3</div>
              <div className={`h-1 w-8 ${step >= 4 ? 'bg-brand-500' : 'bg-dark-600'}`}></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 4 ? 'bg-brand-500 text-white' : 'bg-dark-600 text-gray-400'
              }`}>4</div>
              <div className={`h-1 w-8 ${step >= 5 ? 'bg-brand-500' : 'bg-dark-600'}`}></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= 5 ? 'bg-brand-500 text-white' : 'bg-dark-600 text-gray-400'
              }`}>5</div>
              <div className={`h-1 w-8 ${step >= 6 ? 'bg-brand-500' : 'bg-dark-600'}`}></div>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              step >= 6 ? 'bg-brand-500 text-white' : 'bg-dark-600 text-gray-400'
            }`}>6</div>
          </div>
        </div>
        
        <div className="card">
          {renderStep()}
        </div>
        
        <div className="flex justify-between mt-6">
          {step > 1 && (
            <button
              onClick={handlePrevious}
              className="btn-secondary"
            >
              Previous
            </button>
          )}
          {step < 6 && (
            <button
              onClick={handleNext}
              className="btn-primary ml-auto"
              disabled={
                (step === 1 && (!formData.name || !formData.age || !formData.phone)) ||
                (step === 2 && (!formData.platform || !formData.experience || !formData.weeklyIncome)) ||
                (step === 3 && !formData.city) ||
                (step === 4 && formData.workZones.length === 0)
              }
            >
              Next
            </button>
          )}
          {step === 6 && premium !== null && (
            <button
              onClick={handleComplete}
              className="btn-primary ml-auto"
            >
              Activate Coverage
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
