import React, { useState } from "react";
import { DollarSign, MessageCircle, Handshake, Calculator } from "lucide-react";

const CommercialsNegotiation = ({
  initialCommercials,
  onNegotiationComplete,
}) => {
  const [commercials, setCommercials] = useState({
    initialConsultation: initialCommercials?.initialConsultation || 500,
    hourlyRate: initialCommercials?.hourlyRate || 250,
    estimatedTotalCost: initialCommercials?.estimatedTotalCost || 2500,
    negotiationNotes: "",
  });

  const [negotiationRounds, setNegotiationRounds] = useState([]);

  const handleCommercialChange = (e) => {
    const { name, value } = e.target;
    setCommercials((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleNegotiationNotesChange = (e) => {
    setCommercials((prev) => ({
      ...prev,
      negotiationNotes: e.target.value,
    }));
  };

  const addNegotiationRound = () => {
    const newRound = {
      timestamp: new Date().toLocaleString(),
      initialConsultation: commercials.initialConsultation,
      hourlyRate: commercials.hourlyRate,
      estimatedTotalCost: commercials.estimatedTotalCost,
      notes: commercials.negotiationNotes,
    };

    setNegotiationRounds((prev) => [...prev, newRound]);
    setCommercials((prev) => ({
      ...prev,
      negotiationNotes: "",
    }));
  };

  const calculateTotalCost = () => {
    return commercials.initialConsultation + commercials.hourlyRate * 10; // Assuming 10 hours of work
  };

  const handleFinalizeNegotiation = () => {
    onNegotiationComplete({
      ...commercials,
      totalCost: calculateTotalCost(),
      negotiationHistory: negotiationRounds,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-white shadow-md rounded-lg p-8 space-y-6">
        <h2 className="text-center text-3xl font-extrabold text-primary mb-6">
          Commercials Negotiation
        </h2>

        {/* Commercials Input Section */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* Initial Consultation Fee */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Initial Consultation Fee
            </label>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-5 w-5 text-accent" />
            </div>
            <input
              type="number"
              name="initialConsultation"
              value={commercials.initialConsultation}
              onChange={handleCommercialChange}
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Hourly Rate */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hourly Rate
            </label>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-5 w-5 text-accent" />
            </div>
            <input
              type="number"
              name="hourlyRate"
              value={commercials.hourlyRate}
              onChange={handleCommercialChange}
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Estimated Total Cost */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Total Cost
            </label>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calculator className="h-5 w-5 text-accent" />
            </div>
            <input
              type="number"
              name="estimatedTotalCost"
              value={calculateTotalCost()}
              readOnly
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
            />
          </div>
        </div>

        {/* Negotiation Notes */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Negotiation Notes
          </label>
          <div className="absolute inset-y-0 left-0 pl-3 pt-3 pointer-events-none">
            <MessageCircle className="h-5 w-5 text-accent" />
          </div>
          <textarea
            name="negotiationNotes"
            placeholder="Add your comments or negotiation points"
            value={commercials.negotiationNotes}
            onChange={handleNegotiationNotesChange}
            rows={4}
            className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Negotiation Actions */}
        <div className="flex space-x-4">
          <button
            onClick={addNegotiationRound}
            className="flex-1 bg-secondary text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300 flex items-center justify-center"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Add Negotiation Round
          </button>
          <button
            onClick={handleFinalizeNegotiation}
            className="flex-1 bg-accent text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300 flex items-center justify-center"
          >
            <Handshake className="mr-2 h-5 w-5" />
            Finalize Negotiation
          </button>
        </div>

        {/* Negotiation History */}
        {negotiationRounds.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xl font-semibold text-secondary mb-4">
              Negotiation History
            </h3>
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {negotiationRounds.map((round, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-md border border-gray-200"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">
                      {round.timestamp}
                    </span>
                    <span className="text-sm font-medium text-accent">
                      Round {index + 1}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <strong>Initial Consultation:</strong> $
                      {round.initialConsultation}
                    </div>
                    <div>
                      <strong>Hourly Rate:</strong> ${round.hourlyRate}
                    </div>
                    <div>
                      <strong>Est. Total Cost:</strong> $
                      {round.estimatedTotalCost}
                    </div>
                  </div>
                  {round.notes && (
                    <div className="mt-2 text-sm text-gray-700">
                      <strong>Notes:</strong> {round.notes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cost Breakdown */}
        <div className="mt-6 bg-gray-50 p-4 rounded-md">
          <h3 className="text-xl font-semibold text-secondary mb-4">
            Cost Breakdown
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Initial Consultation Fee</p>
              <p className="text-lg font-bold">
                ${commercials.initialConsultation}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Hourly Rate</p>
              <p className="text-lg font-bold">${commercials.hourlyRate}/hr</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Estimated Hours</p>
              <p className="text-lg font-bold">10 hrs</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Estimated Cost</p>
              <p className="text-xl font-bold text-accent">
                ${calculateTotalCost()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommercialsNegotiation;
