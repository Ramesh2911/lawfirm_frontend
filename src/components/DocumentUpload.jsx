import React, { useState } from "react";
import { Upload, Lock, FileText, CheckCircle } from "lucide-react";
import { encryptDocument, generateDocumentId } from "../utils/encryption";

const DocumentUpload = ({ onDocumentUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isEncrypted, setIsEncrypted] = useState(false);
  const [encryptedDocument, setEncryptedDocument] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setIsEncrypted(false);
      setEncryptedDocument(null);
    }
  };

  const handleEncrypt = () => {
    if (!selectedFile) {
      alert("Please select a file first");
      return;
    }

    // Read file as text (in a real app, you'd handle different file types)
    const reader = new FileReader();
    reader.onload = (event) => {
      const fileContent = event.target.result;

      // Create document object with metadata
      const documentToEncrypt = {
        id: generateDocumentId(),
        name: selectedFile.name,
        type: selectedFile.type,
        size: selectedFile.size,
        content: fileContent,
      };

      // Encrypt the document
      const encrypted = encryptDocument(documentToEncrypt);

      if (encrypted) {
        setEncryptedDocument(encrypted);
        setIsEncrypted(true);
      }
    };
    reader.readAsText(selectedFile);
  };

  const handleUpload = () => {
    if (encryptedDocument) {
      onDocumentUpload(encryptedDocument);
    } else {
      alert("Please encrypt the document first");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white shadow-md rounded-lg p-8 space-y-6">
        <h2 className="text-center text-3xl font-extrabold text-primary mb-6">
          Secure Document Upload
        </h2>

        {/* File Input */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            id="document-upload"
            className="hidden"
            onChange={handleFileSelect}
          />
          <label
            htmlFor="document-upload"
            className="cursor-pointer flex flex-col items-center"
          >
            <Upload className="h-10 w-10 text-accent mb-4" />
            <span className="text-gray-600">
              {selectedFile
                ? `Selected: ${selectedFile.name}`
                : "Click to Select Document"}
            </span>
          </label>
        </div>

        {/* Encryption Status */}
        <div className="flex items-center justify-between bg-gray-50 p-4 rounded-md">
          <div className="flex items-center space-x-3">
            <Lock
              className={`h-6 w-6 ${
                isEncrypted ? "text-green-500" : "text-gray-400"
              }`}
            />
            <span
              className={`${isEncrypted ? "text-green-600" : "text-gray-600"}`}
            >
              {isEncrypted ? "Document Encrypted" : "Encrypt Document"}
            </span>
          </div>
          {selectedFile && !isEncrypted && (
            <button
              onClick={handleEncrypt}
              className="bg-accent text-white px-3 py-1 rounded-md hover:bg-blue-600 transition duration-300"
            >
              Encrypt
            </button>
          )}
          {isEncrypted && <CheckCircle className="h-6 w-6 text-green-500" />}
        </div>

        {/* Document Details */}
        {selectedFile && (
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex items-center space-x-3">
              <FileText className="h-6 w-6 text-accent" />
              <div>
                <p className="font-medium">{selectedFile.name}</p>
                <p className="text-sm text-gray-600">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={!isEncrypted}
          className={`w-full py-3 rounded-md transition duration-300 ${
            isEncrypted
              ? "bg-accent text-white hover:bg-blue-600"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Upload Encrypted Document
        </button>
      </div>
    </div>
  );
};

export default DocumentUpload;
