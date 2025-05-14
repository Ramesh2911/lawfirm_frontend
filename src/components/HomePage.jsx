import React, { useState } from "react";
import { ArrowRight, Gavel, Shield, Clock, MessageSquare } from "lucide-react";

const CaseTypeCard = ({ icon, title, description, minPrice, onClick }) => {
  return (
    <div 
      className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-l-4 border-accent cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start">
        <div className="mr-4 p-2 bg-blue-100 rounded-full">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-primary">{title}</h3>
          <p className="text-gray-600 text-sm mt-1">{description}</p>
          <p className="text-accent font-semibold mt-2">Starting from ₹{minPrice}</p>
        </div>
      </div>
    </div>
  );
};

const CaseForm = ({ selectedType, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    caseDescription: "",
    budget: "",
    preferredContact: "email"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add case type to the form data
    onSubmit({
      ...formData,
      caseType: selectedType.title,
      minPrice: selectedType.minPrice
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <button 
        onClick={onBack}
        className="mb-4 text-accent hover:text-blue-700 flex items-center"
      >
        <span className="transform rotate-180 inline-block mr-1">
          <ArrowRight size={16} />
        </span>
        Back to case types
      </button>
      
      <h3 className="text-xl font-bold text-primary mb-4">
        {selectedType.title} - Case Details
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">Budget (in ₹)</label>
            <input
              type="number"
              name="budget"
              min={selectedType.minPrice}
              value={formData.budget || selectedType.minPrice}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <p className="text-xs text-gray-500 mt-1">Minimum budget: ₹{selectedType.minPrice}</p>
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-1">Case Description</label>
          <textarea
            name="caseDescription"
            value={formData.caseDescription}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="Please describe your legal situation in detail..."
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-1">Preferred Contact Method</label>
          <div className="flex gap-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="preferredContact"
                value="email"
                checked={formData.preferredContact === "email"}
                onChange={handleChange}
                className="text-accent"
              />
              <span className="ml-2">Email</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="preferredContact"
                value="phone"
                checked={formData.preferredContact === "phone"}
                onChange={handleChange}
                className="text-accent"
              />
              <span className="ml-2">Phone</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="preferredContact"
                value="whatsapp"
                checked={formData.preferredContact === "whatsapp"}
                onChange={handleChange}
                className="text-accent"
              />
              <span className="ml-2">WhatsApp</span>
            </label>
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-accent text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300 flex items-center justify-center"
        >
          Submit Case Details
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </form>
    </div>
  );
};

const HomePage = ({ onClientSubmit, onLoginClick }) => {
  const [showForm, setShowForm] = useState(false);
  const [selectedCaseType, setSelectedCaseType] = useState(null);

  const caseTypes = [
    {
      icon: <Gavel className="h-6 w-6 text-accent" />,
      title: "Civil Litigation",
      description: "Legal disputes between individuals, businesses, or organizations",
      minPrice: 5000
    },
    {
      icon: <Shield className="h-6 w-6 text-accent" />,
      title: "Criminal Defense",
      description: "Representation for those charged with criminal offenses",
      minPrice: 10000
    },
    {
      icon: <Clock className="h-6 w-6 text-accent" />,
      title: "Family Law",
      description: "Divorce, custody, adoption, and other family-related legal matters",
      minPrice: 3000
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-accent" />,
      title: "Business Consultation",
      description: "Legal advice for startups, contracts, and business operations",
      minPrice: 8000
    }
  ];

  const handleCaseTypeSelect = (caseType) => {
    setSelectedCaseType(caseType);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    // Save to localStorage
    const cases = JSON.parse(localStorage.getItem("pendingCases") || "[]");
    const newCase = {
      id: Date.now().toString(),
      ...formData,
      status: "pending",
      submittedAt: new Date().toISOString(),
      isLoggedIn: false
    };
    
    localStorage.setItem("pendingCases", JSON.stringify([...cases, newCase]));
    
    // Pass the data to parent component
    onClientSubmit(newCase);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Gavel className="h-8 w-8 text-accent" />
                <span className="ml-2 text-xl font-bold text-primary">XD LAW</span>
              </div>
            </div>
            
            <nav className="flex space-x-8">
              <a href="#" className="text-primary hover:text-accent px-3 py-2 text-sm font-medium">Home</a>
              <a href="#" className="text-primary hover:text-accent px-3 py-2 text-sm font-medium">Services</a>
              <a href="#" className="text-primary hover:text-accent px-3 py-2 text-sm font-medium">About Us</a>
              <a href="#" className="text-primary hover:text-accent px-3 py-2 text-sm font-medium">Contact</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => onLoginClick("client")}
                className="px-4 py-2 border border-accent text-accent rounded-md hover:bg-accent hover:text-white transition duration-300"
              >
                Client Login
              </button>
              <button 
                onClick={() => onLoginClick("lawyer")}
                className="px-4 py-2 bg-accent text-white rounded-md hover:bg-blue-600 transition duration-300"
              >
                Lawyer Login
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Expert Legal Solutions
            </h1>
            <p className="mt-6 text-xl max-w-3xl mx-auto">
              Connecting you with qualified legal professionals for all your legal needs.
              Get professional consultation at affordable rates.
            </p>
            <div className="mt-10">
              <button className="px-8 py-3 bg-accent text-white rounded-md text-lg font-medium hover:bg-blue-600 transition duration-300">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Case Selection and Form Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary">Find Legal Help</h2>
          <p className="mt-2 text-lg text-gray-600">
            Select your case type and provide details to get connected with the right legal expert
          </p>
        </div>

        {!showForm ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseTypes.map((caseType, index) => (
              <CaseTypeCard
                key={index}
                {...caseType}
                onClick={() => handleCaseTypeSelect(caseType)}
              />
            ))}
          </div>
        ) : (
          <CaseForm
            selectedType={selectedCaseType}
            onSubmit={handleFormSubmit}
            onBack={() => setShowForm(false)}
          />
        )}
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-primary">Why Choose Us</h2>
            <p className="mt-2 text-lg text-gray-600">
              Our platform offers unique advantages for your legal needs
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-primary">Verified Lawyers</h3>
              <p className="mt-2 text-gray-500">
                All our lawyers are thoroughly vetted and have verified credentials to ensure quality service.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full">
                <MessageSquare className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-primary">Easy Communication</h3>
              <p className="mt-2 text-gray-500">
                Direct messaging system allows seamless communication with your legal representatives.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-primary">Flexible Scheduling</h3>
              <p className="mt-2 text-gray-500">
                Book appointments at your convenience, either online or in-person based on your preference.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-primary">What Our Clients Say</h2>
            <p className="mt-2 text-lg text-gray-600">
              Hear from people who have used our services
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold">Client {i}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, j) => (
                        <span key={j}>★</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">
                  "The service was excellent. I got connected with a skilled lawyer who helped me navigate through my legal issue efficiently. Highly recommended!"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center">
                <Gavel className="h-8 w-8 text-white" />
                <span className="ml-2 text-xl font-bold">XD LAW</span>
              </div>
              <p className="mt-2 text-sm">
                Connecting clients with legal professionals for efficient and effective legal solutions.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Home</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Services</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal Areas</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Civil Litigation</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Criminal Defense</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Family Law</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Business Law</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <address className="not-italic text-gray-300">
                <p>123 Law Street</p>
                <p>Mumbai, MH 400001</p>
                <p className="mt-3">contact@xdlaw.com</p>
                <p>+91 9876543210</p>
              </address>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} XD LAW. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
