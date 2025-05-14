import React, { useMemo, useState } from "react";
import {
  DollarSign,
  FileCheck,
  MessageCircle,
  Search,
  CheckCircle,
  XCircle,
} from "lucide-react";

const LawyerReview = ({
  clientDetails,
  user,
  onCommercialShare,
  onDocumentRequest,
}) => {
  const safeClientDetails = useMemo(
    () => ({
      clientName: clientDetails?.clientName || user?.name || "Unknown Client",
      contactNumber: clientDetails?.contactNumber || "N/A",
      emailId: clientDetails?.emailId || user?.email || "no-email@example.com",
      storyLine: clientDetails?.storyLine || "No case description provided",
    }),
    [clientDetails, user]
  );
  // State for detailed review and commercials
  const [reviewDetails, setReviewDetails] = useState({
    casePreliminaryAssessment: "",
    requiredDocuments: [],
    potentialLegalIssues: [],
    initialWorkScope: "",
  });

  // State for commercials
  const [commercials, setCommercials] = useState({
    initialConsultation: 500,
    hourlyRate: 250,
    estimatedTotalWorkHours: 0,
    estimatedTotalCost: 0,
  });

  // State for document requirements
  const [documentRequirements, setDocumentRequirements] = useState({
    mandatoryDocs: [],
    optionalDocs: [],
    specificInstructions: "",
  });

  // Handle preliminary case assessment
  const handleAssessmentChange = (e) => {
    setReviewDetails((prev) => ({
      ...prev,
      casePreliminaryAssessment: e.target.value,
    }));
  };

  // Add potential legal issues
  const handleAddLegalIssue = () => {
    setReviewDetails((prev) => ({
      ...prev,
      potentialLegalIssues: [
        ...prev.potentialLegalIssues,
        `Issue ${prev.potentialLegalIssues.length + 1}`,
      ],
    }));
  };

  // Update commercial estimates
  const updateCommercials = (e) => {
    const { name, value } = e.target;
    const updatedCommercials = {
      ...commercials,
      [name]: parseFloat(value) || 0,
    };

    // Calculate total estimated cost
    updatedCommercials.estimatedTotalCost =
      updatedCommercials.initialConsultation +
      updatedCommercials.hourlyRate *
        updatedCommercials.estimatedTotalWorkHours;

    setCommercials(updatedCommercials);
  };

  // Add required document
  const handleAddDocument = (type) => {
    const newDoc = prompt(`Enter ${type} document name:`);
    if (newDoc) {
      setDocumentRequirements((prev) => ({
        ...prev,
        [type]: [...prev[type], newDoc],
      }));
    }
  };

  // Submit review and commercials
  const handleSubmitReview = () => {
    // Combine all review information
    const fullReview = {
      safeClientDetails,
      reviewDetails,
      commercials,
      documentRequirements,
    };

    // Share with parent component
    onCommercialShare(fullReview);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-white shadow-md rounded-lg p-8 space-y-6">
        <h2 className="text-2xl font-bold text-primary text-center mb-4">
          Lawyer Case Review
        </h2>

        {/* Client Details Section */}
        <div className="bg-gray-50 p-4 rounded-md">
          <h3 className="text-lg font-semibold text-secondary mb-2">
            Client Details
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <p>
              <strong>Name:</strong> {safeClientDetails.clientName}
            </p>
            <p>
              <strong>Contact:</strong> {safeClientDetails.contactNumber}
            </p>
            <p>
              <strong>Email:</strong> {safeClientDetails.emailId}
            </p>
          </div>
          <div className="mt-2">
            <strong>Case Description:</strong>
            <p className="text-sm text-gray-600">
              {safeClientDetails.storyLine}
            </p>
          </div>
        </div>

        {/* Preliminary Case Assessment */}
        <div className="space-y-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preliminary Case Assessment
            </label>
            <textarea
              value={reviewDetails.casePreliminaryAssessment}
              onChange={handleAssessmentChange}
              rows={4}
              placeholder="Provide initial thoughts on the case, potential challenges, and preliminary legal perspective"
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Potential Legal Issues */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-gray-700">
                Potential Legal Issues
              </label>
              <button
                onClick={handleAddLegalIssue}
                className="text-sm text-accent hover:underline"
              >
                + Add Issue
              </button>
            </div>
            <div className="space-y-2">
              {reviewDetails.potentialLegalIssues.map((issue, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <XCircle
                    className="h-5 w-5 text-red-500 cursor-pointer"
                    onClick={() => {
                      const newIssues = [...reviewDetails.potentialLegalIssues];
                      newIssues.splice(index, 1);
                      setReviewDetails((prev) => ({
                        ...prev,
                        potentialLegalIssues: newIssues,
                      }));
                    }}
                  />
                  <input
                    type="text"
                    value={issue}
                    onChange={(e) => {
                      const newIssues = [...reviewDetails.potentialLegalIssues];
                      newIssues[index] = e.target.value;
                      setReviewDetails((prev) => ({
                        ...prev,
                        potentialLegalIssues: newIssues,
                      }));
                    }}
                    className="flex-grow px-2 py-1 border border-gray-300 rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Commercials */}
          <div className="grid md:grid-cols-3 gap-4">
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
                onChange={updateCommercials}
                className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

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
                onChange={updateCommercials}
                className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Work Hours
              </label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-accent" />
              </div>
              <input
                type="number"
                name="estimatedTotalWorkHours"
                value={commercials.estimatedTotalWorkHours}
                onChange={updateCommercials}
                className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Total Estimated Cost */}
            <div className="col-span-full mt-2 bg-gray-50 p-3 rounded-md">
              <div className="flex justify-between">
                <span className="font-medium">Total Estimated Cost:</span>
                <span className="font-bold text-accent">
                  ${commercials.estimatedTotalCost.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Document Requirements */}
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {/* Mandatory Documents */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Mandatory Documents
                  </label>
                  <button
                    onClick={() => handleAddDocument("mandatoryDocs")}
                    className="text-sm text-accent hover:underline"
                  >
                    + Add Document
                  </button>
                </div>
                <div className="space-y-2">
                  {documentRequirements.mandatoryDocs.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span>{doc}</span>
                      <XCircle
                        className="h-5 w-5 text-red-500 cursor-pointer"
                        onClick={() => {
                          const newDocs = [
                            ...documentRequirements.mandatoryDocs,
                          ];
                          newDocs.splice(index, 1);
                          setDocumentRequirements((prev) => ({
                            ...prev,
                            mandatoryDocs: newDocs,
                          }));
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Documents */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Optional Documents
                  </label>
                  <button
                    onClick={() => handleAddDocument("optionalDocs")}
                    className="text-sm text-accent hover:underline"
                  >
                    + Add Document
                  </button>
                </div>
                <div className="space-y-2">
                  {documentRequirements.optionalDocs.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <MessageCircle className="h-5 w-5 text-blue-500" />
                      <span>{doc}</span>
                      <XCircle
                        className="h-5 w-5 text-red-500 cursor-pointer"
                        onClick={() => {
                          const newDocs = [
                            ...documentRequirements.optionalDocs,
                          ];
                          newDocs.splice(index, 1);
                          setDocumentRequirements((prev) => ({
                            ...prev,
                            optionalDocs: newDocs,
                          }));
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Specific Instructions */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Specific Document Instructions
              </label>
              <textarea
                value={documentRequirements.specificInstructions}
                onChange={(e) =>
                  setDocumentRequirements((prev) => ({
                    ...prev,
                    specificInstructions: e.target.value,
                  }))
                }
                rows={3}
                placeholder="Any specific instructions or notes for document preparation"
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          {/* Submit Review */}
          <button
            onClick={handleSubmitReview}
            className="w-full bg-accent text-white py-3 rounded-md hover:bg-blue-600 transition duration-300 flex items-center justify-center"
          >
            <FileCheck className="mr-2 h-5 w-5" />
            Submit Case Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default LawyerReview;
