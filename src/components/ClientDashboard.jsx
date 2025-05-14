import React, { useState, useEffect } from "react";
import {
  FileText,
  MessageCircle,
  Calendar,
  DollarSign,
  Briefcase,
  X,
  CheckCircle,
  Clock,
  LogOut,
  ArrowLeft,
  Plus,
  Gavel,
  Shield,
} from "lucide-react";

const StatusBadge = ({ status }) => {
  let bgColor, textColor, icon;

  switch (status.toLowerCase()) {
    case "pending":
      bgColor = "bg-yellow-100";
      textColor = "text-yellow-800";
      icon = <Clock className="h-4 w-4 mr-1" />;
      break;
    case "negotiating":
      bgColor = "bg-blue-100";
      textColor = "text-blue-800";
      icon = <MessageCircle className="h-4 w-4 mr-1" />;
      break;
    case "accepted":
      bgColor = "bg-green-100";
      textColor = "text-green-800";
      icon = <CheckCircle className="h-4 w-4 mr-1" />;
      break;
    case "rejected":
      bgColor = "bg-red-100";
      textColor = "text-red-800";
      icon = <X className="h-4 w-4 mr-1" />;
      break;
    default:
      bgColor = "bg-gray-100";
      textColor = "text-gray-800";
      icon = <FileText className="h-4 w-4 mr-1" />;
  }

  return (
    <span
      className={`${bgColor} ${textColor} px-2 py-1 rounded-full text-xs flex items-center`}
    >
      {icon}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const CreateCaseForm = ({ onSubmit, onCancel }) => {
  const [selectedType, setSelectedType] = useState(null);
  const [showTypeSelection, setShowTypeSelection] = useState(true);
  const [formData, setFormData] = useState({
    caseDescription: "",
    budget: "",
    preferredContact: "email",
  });

  const caseTypes = [
    {
      icon: <Gavel className="h-6 w-6 text-accent" />,
      title: "Civil Litigation",
      description:
        "Legal disputes between individuals, businesses, or organizations",
      minPrice: 5000,
    },
    {
      icon: <Shield className="h-6 w-6 text-accent" />,
      title: "Criminal Defense",
      description: "Representation for those charged with criminal offenses",
      minPrice: 10000,
    },
    {
      icon: <Clock className="h-6 w-6 text-accent" />,
      title: "Family Law",
      description:
        "Divorce, custody, adoption, and other family-related legal matters",
      minPrice: 3000,
    },
    {
      icon: <MessageCircle className="h-6 w-6 text-accent" />,
      title: "Business Consultation",
      description:
        "Legal advice for startups, contracts, and business operations",
      minPrice: 8000,
    },
  ];

  const handleCaseTypeSelect = (caseType) => {
    setSelectedType(caseType);
    setShowTypeSelection(false);
    setFormData((prev) => ({
      ...prev,
      budget: caseType.minPrice,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      caseType: selectedType.title,
      minPrice: selectedType.minPrice,
    });
  };

  if (showTypeSelection) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-primary">Select Case Type</h2>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {caseTypes.map((caseType, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg border border-gray-200 hover:border-accent hover:shadow-md transition-all cursor-pointer"
              onClick={() => handleCaseTypeSelect(caseType)}
            >
              <div className="flex items-start">
                <div className="mr-3 p-2 bg-blue-50 rounded-full">
                  {caseType.icon}
                </div>
                <div>
                  <h3 className="font-medium text-primary">{caseType.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {caseType.description}
                  </p>
                  <p className="text-accent font-medium mt-1">
                    Starting from ₹{caseType.minPrice}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-primary">
          New Case: {selectedType.title}
        </h2>
        <button
          onClick={() => setShowTypeSelection(true)}
          className="text-accent hover:text-blue-700 flex items-center text-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Change Type
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">
            Case Description
          </label>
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

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">
            Budget (in ₹)
          </label>
          <input
            type="number"
            name="budget"
            min={selectedType.minPrice}
            value={formData.budget || selectedType.minPrice}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Minimum budget: ₹{selectedType.minPrice}
          </p>
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">
            Preferred Contact Method
          </label>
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

        <div className="flex space-x-4 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-accent hover:bg-blue-600"
          >
            Submit Case
          </button>
        </div>
      </form>
    </div>
  );
};

const NegotiationPanel = ({ caseDetails, onSubmit, onCancel }) => {
  const [counterOffer, setCounterOffer] = useState(
    caseDetails.budget || caseDetails.minPrice || 5000
  );
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    onSubmit({
      amount: counterOffer,
      message,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
      <h3 className="text-lg font-medium text-primary mb-3">Negotiate Terms</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Counter Offer (₹)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              min={caseDetails.minPrice || 1000}
              value={counterOffer}
              onChange={(e) => setCounterOffer(Number(e.target.value))}
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
            placeholder="Explain your counter offer..."
          />
        </div>

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-accent hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Submit Offer
          </button>
        </div>
      </div>
    </div>
  );
};

const NegotiationHistory = ({ history }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
      <h3 className="text-lg font-medium text-primary mb-3">
        Negotiation History
      </h3>

      <div className="space-y-4 max-h-64 overflow-y-auto">
        {history.length === 0 ? (
          <p className="text-gray-500 text-center py-4">
            No negotiation history yet
          </p>
        ) : (
          history.map((item, index) => (
            <div
              key={index}
              className="bg-white p-3 rounded border border-gray-200"
            >
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium">
                  {item.sender === "client" ? "You" : "Lawyer"}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(item.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="mt-1 text-sm text-gray-700">
                <p className="font-medium">Amount: ₹{item.amount}</p>
                <p className="mt-1">{item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const ScheduleAppointment = ({ caseDetails, onSubmit, onCancel }) => {
  const [appointmentDetails, setAppointmentDetails] = useState({
    date: "",
    time: "",
    type: "physical",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointmentDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    onSubmit({
      ...appointmentDetails,
      timestamp: new Date().toISOString(),
      status: "pending",
    });
  };

  // Get tomorrow's date as the minimum selectable date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
      <h3 className="text-lg font-medium text-primary mb-3">
        Schedule Appointment
      </h3>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              min={minDate}
              value={appointmentDetails.date}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time
            </label>
            <input
              type="time"
              name="time"
              value={appointmentDetails.time}
              onChange={handleChange}
              required
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Appointment Type
          </label>
          <select
            name="type"
            value={appointmentDetails.type}
            onChange={handleChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
          >
            <option value="physical">Physical Meeting</option>
            <option value="video">Video Call</option>
            <option value="phone">Phone Call</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Additional Notes
          </label>
          <textarea
            name="notes"
            value={appointmentDetails.notes}
            onChange={handleChange}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
            placeholder="Any specific requirements or questions for the appointment"
          />
        </div>

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-accent hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Request Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

const ClientDashboard = ({ user, onLogout }) => {
  const [cases, setCases] = useState([]);
  const [activeCase, setActiveCase] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [showNegotiation, setShowNegotiation] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [showCreateCase, setShowCreateCase] = useState(false);

  // Load cases from localStorage on component mount
  useEffect(() => {
    loadCases();
  }, []);

  const loadCases = () => {
    // Load user's cases if they're registered
    if (user.id) {
      const clients = JSON.parse(localStorage.getItem("clients") || "[]");
      const currentClient = clients.find((client) => client.id === user.id);

      if (currentClient && currentClient.cases) {
        setCases(currentClient.cases);
      }
    }

    // Also load pending cases from the homepage submissions
    const pendingCases = JSON.parse(
      localStorage.getItem("pendingCases") || "[]"
    );
    const userPendingCases = pendingCases.filter(
      (c) =>
        (user.email && c.email === user.email) ||
        (user.phone && c.phone === user.phone)
    );

    setCases((prevCases) => [...prevCases, ...userPendingCases]);

    // Set active case to the first one if none is selected
    if (userPendingCases.length > 0 && !activeCase) {
      setActiveCase(userPendingCases[0]);
    }
  };

  const handleCreateCaseSubmit = (caseData) => {
    // Create a new case
    const newCase = {
      id: Date.now().toString(),
      ...caseData,
      fullName: user.fullName || user.name,
      email: user.email,
      phone: user.phone,
      status: "pending",
      submittedAt: new Date().toISOString(),
      isLoggedIn: true,
    };

    // Update state
    const updatedCases = [...cases, newCase];
    setCases(updatedCases);
    setActiveCase(newCase);
    setShowCreateCase(false);

    // Save to localStorage
    updateLocalStorage(updatedCases);
  };

  const handleNegotiationSubmit = (negotiationDetails) => {
    // Add the negotiation to the case history
    const updatedCase = {
      ...activeCase,
      status: "negotiating",
      negotiations: [
        ...(activeCase.negotiations || []),
        {
          ...negotiationDetails,
          sender: "client",
        },
      ],
    };

    // Update the cases array
    const updatedCases = cases.map((c) =>
      c.id === activeCase.id ? updatedCase : c
    );

    // Update state
    setCases(updatedCases);
    setActiveCase(updatedCase);
    setShowNegotiation(false);

    // Save to localStorage
    updateLocalStorage(updatedCases);
  };

  const handleScheduleSubmit = (appointmentDetails) => {
    // Add the appointment to the case
    const updatedCase = {
      ...activeCase,
      appointment: appointmentDetails,
    };

    // Update the cases array
    const updatedCases = cases.map((c) =>
      c.id === activeCase.id ? updatedCase : c
    );

    // Update state
    setCases(updatedCases);
    setActiveCase(updatedCase);
    setShowSchedule(false);

    // Save to localStorage
    updateLocalStorage(updatedCases);
  };

  const updateLocalStorage = (updatedCases) => {
    // Update pendingCases in localStorage
    const pendingCases = JSON.parse(
      localStorage.getItem("pendingCases") || "[]"
    );
    const otherPendingCases = pendingCases.filter(
      (c) => !updatedCases.some((uc) => uc.id === c.id)
    );
    const updatedPendingCases = [
      ...otherPendingCases,
      ...updatedCases.filter((c) => !c.isLoggedIn),
    ];
    localStorage.setItem("pendingCases", JSON.stringify(updatedPendingCases));

    // Update client's cases if they're registered
    if (user.id) {
      const clients = JSON.parse(localStorage.getItem("clients") || "[]");
      const updatedClients = clients.map((client) => {
        if (client.id === user.id) {
          return {
            ...client,
            cases: updatedCases.filter((c) => c.isLoggedIn),
          };
        }
        return client;
      });
      localStorage.setItem("clients", JSON.stringify(updatedClients));
    }
  };

  // If no cases are available and not creating a new case
  if (cases.length === 0 && !showCreateCase) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-xl font-bold text-primary">Client Dashboard</h1>
            <div className="flex items-center">
              <span className="mr-4 text-gray-600">
                Welcome, {user.fullName || user.name || "Client"}
              </span>
              <button
                onClick={onLogout}
                className="flex items-center text-gray-600 hover:text-accent"
              >
                <LogOut className="h-5 w-5 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </header>

        <div className="flex-grow flex items-center justify-center">
          <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md">
            <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-2">
              No Cases Found
            </h2>
            <p className="text-gray-600 mb-6">
              You haven't submitted any case requests yet. Create a new case to
              get started.
            </p>
            <button
              onClick={() => setShowCreateCase(true)}
              className="px-4 py-2 bg-accent text-white rounded-md hover:bg-blue-600 transition duration-300 flex items-center mx-auto"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create New Case
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If creating a new case and no existing cases
  if (showCreateCase && cases.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-xl font-bold text-primary">Client Dashboard</h1>
            <div className="flex items-center">
              <span className="mr-4 text-gray-600">
                Welcome, {user.fullName || user.name || "Client"}
              </span>
              <button
                onClick={onLogout}
                className="flex items-center text-gray-600 hover:text-accent"
              >
                <LogOut className="h-5 w-5 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex-grow">
          <div className="bg-white rounded-lg shadow-md p-6">
            <CreateCaseForm
              onSubmit={handleCreateCaseSubmit}
              onCancel={() => setShowCreateCase(false)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-primary">Client Dashboard</h1>
          <div className="flex items-center">
            <span className="mr-4 text-gray-600">
              Welcome, {user.fullName || user.name || "Client"}
            </span>
            <button
              onClick={onLogout}
              className="flex items-center text-gray-600 hover:text-accent"
            >
              <LogOut className="h-5 w-5 mr-1" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex-grow">
        {showCreateCase ? (
          <div className="bg-white rounded-lg shadow-md p-6">
            <CreateCaseForm
              onSubmit={handleCreateCaseSubmit}
              onCancel={() => setShowCreateCase(false)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Case List (Sidebar) */}
            <div className="md:col-span-1 bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 bg-primary text-white flex justify-between items-center">
                <h2 className="text-lg font-semibold flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  Your Cases
                </h2>
                <button
                  onClick={() => setShowCreateCase(true)}
                  className="bg-white text-primary p-1 rounded-full hover:bg-gray-100"
                  title="Create New Case"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-y-auto max-h-[70vh]">
                {cases.map((caseItem) => (
                  <div
                    key={caseItem.id}
                    className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition ${
                      activeCase && activeCase.id === caseItem.id
                        ? "bg-blue-50"
                        : ""
                    }`}
                    onClick={() => {
                      setActiveCase(caseItem);
                      setActiveTab("details");
                      setShowNegotiation(false);
                      setShowSchedule(false);
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium text-primary">
                        {caseItem.caseType || "Legal Consultation"}
                      </h3>
                      <StatusBadge status={caseItem.status || "pending"} />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Submitted:{" "}
                      {new Date(caseItem.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Case Details (Main Content) */}
            <div className="md:col-span-3 bg-white rounded-lg shadow-md overflow-hidden">
              {activeCase ? (
                <>
                  <div className="p-4 bg-primary text-white flex justify-between items-center">
                    <h2 className="text-lg font-semibold">
                      {activeCase.caseType || "Legal Consultation"} Details
                    </h2>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setActiveTab("details");
                          setShowNegotiation(false);
                          setShowSchedule(false);
                        }}
                        className={`px-3 py-1 text-sm rounded-md transition ${
                          activeTab === "details"
                            ? "bg-white text-primary"
                            : "bg-primary text-white hover:bg-opacity-80"
                        }`}
                      >
                        Details
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab("negotiations");
                          setShowNegotiation(false);
                          setShowSchedule(false);
                        }}
                        className={`px-3 py-1 text-sm rounded-md transition ${
                          activeTab === "negotiations"
                            ? "bg-white text-primary"
                            : "bg-primary text-white hover:bg-opacity-80"
                        }`}
                      >
                        Negotiations
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab("appointment");
                          setShowNegotiation(false);
                          setShowSchedule(false);
                        }}
                        className={`px-3 py-1 text-sm rounded-md transition ${
                          activeTab === "appointment"
                            ? "bg-white text-primary"
                            : "bg-primary text-white hover:bg-opacity-80"
                        }`}
                      >
                        Appointment
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    {activeTab === "details" && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h3 className="text-sm font-medium text-gray-500">
                              Case Type
                            </h3>
                            <p className="mt-1 text-primary font-medium">
                              {activeCase.caseType || "Legal Consultation"}
                            </p>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-gray-500">
                              Status
                            </h3>
                            <div className="mt-1">
                              <StatusBadge
                                status={activeCase.status || "pending"}
                              />
                            </div>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-gray-500">
                              Budget
                            </h3>
                            <p className="mt-1 text-primary font-medium">
                              ₹
                              {activeCase.budget ||
                                activeCase.minPrice ||
                                "Not specified"}
                            </p>
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-gray-500">
                              Submitted On
                            </h3>
                            <p className="mt-1 text-primary">
                              {new Date(
                                activeCase.submittedAt
                              ).toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-sm font-medium text-gray-500">
                            Case Description
                          </h3>
                          <p className="mt-1 text-primary bg-gray-50 p-3 rounded-md">
                            {activeCase.caseDescription}
                          </p>
                        </div>

                        <div className="border-t border-gray-200 pt-4">
                          <h3 className="text-lg font-medium text-primary mb-3">
                            Actions
                          </h3>
                          <div className="flex space-x-4">
                            <button
                              onClick={() => {
                                setShowNegotiation(true);
                                setShowSchedule(false);
                                setActiveTab("negotiations");
                              }}
                              className="flex-1 py-2 px-4 border border-accent text-accent rounded-md hover:bg-accent hover:text-white transition duration-300 flex items-center justify-center"
                            >
                              <MessageCircle className="mr-2 h-5 w-5" />
                              Negotiate
                            </button>
                            <button
                              onClick={() => {
                                setShowSchedule(true);
                                setShowNegotiation(false);
                                setActiveTab("appointment");
                              }}
                              className="flex-1 py-2 px-4 border border-accent text-accent rounded-md hover:bg-accent hover:text-white transition duration-300 flex items-center justify-center"
                            >
                              <Calendar className="mr-2 h-5 w-5" />
                              Schedule Meeting
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "negotiations" && (
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-lg font-medium text-primary">
                            Negotiations
                          </h3>
                          {!showNegotiation && (
                            <button
                              onClick={() => setShowNegotiation(true)}
                              className="px-3 py-1 text-sm bg-accent text-white rounded-md hover:bg-blue-600 transition"
                            >
                              New Offer
                            </button>
                          )}
                        </div>

                        {showNegotiation ? (
                          <NegotiationPanel
                            caseDetails={activeCase}
                            onSubmit={handleNegotiationSubmit}
                            onCancel={() => setShowNegotiation(false)}
                          />
                        ) : (
                          <NegotiationHistory
                            history={activeCase.negotiations || []}
                          />
                        )}
                      </div>
                    )}

                    {activeTab === "appointment" && (
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-lg font-medium text-primary">
                            Appointment
                          </h3>
                          {!showSchedule && !activeCase.appointment && (
                            <button
                              onClick={() => setShowSchedule(true)}
                              className="px-3 py-1 text-sm bg-accent text-white rounded-md hover:bg-blue-600 transition"
                            >
                              Schedule New
                            </button>
                          )}
                        </div>

                        {showSchedule ? (
                          <ScheduleAppointment
                            caseDetails={activeCase}
                            onSubmit={handleScheduleSubmit}
                            onCancel={() => setShowSchedule(false)}
                          />
                        ) : activeCase.appointment ? (
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <h3 className="text-lg font-medium text-primary mb-3">
                              Appointment Details
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium text-gray-500">
                                  Date & Time
                                </p>
                                <p className="font-medium">
                                  {activeCase.appointment.date} at{" "}
                                  {activeCase.appointment.time}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-500">
                                  Type
                                </p>
                                <p className="font-medium capitalize">
                                  {activeCase.appointment.type} Meeting
                                </p>
                              </div>
                              <div className="md:col-span-2">
                                <p className="text-sm font-medium text-gray-500">
                                  Status
                                </p>
                                <StatusBadge
                                  status={
                                    activeCase.appointment.status || "pending"
                                  }
                                />
                              </div>
                              {activeCase.appointment.notes && (
                                <div className="md:col-span-2">
                                  <p className="text-sm font-medium text-gray-500">
                                    Notes
                                  </p>
                                  <p className="bg-white p-2 rounded border border-gray-200 mt-1">
                                    {activeCase.appointment.notes}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-10 bg-gray-50 rounded-lg">
                            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                            <h3 className="text-xl font-medium text-gray-700 mb-2">
                              No Appointment Scheduled
                            </h3>
                            <p className="text-gray-500 max-w-md mx-auto mb-6">
                              You haven't scheduled any appointments with your
                              lawyer yet. Click the button above to schedule a
                              meeting.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="p-6 text-center">
                  <h3 className="text-lg font-medium text-gray-700">
                    Select a case from the list to view details
                  </h3>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;
