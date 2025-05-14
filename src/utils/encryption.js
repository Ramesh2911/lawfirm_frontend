import CryptoJS from "crypto-js";

// Secret key for encryption (in real-world, this would be more securely managed)
const SECRET_KEY = "LEGAL_CONSULTATION_SECRET_2024";

export const encryptDocument = (document) => {
  try {
    // Convert document to string if it's not already
    const documentString = JSON.stringify(document);

    // Encrypt the document
    const encryptedDocument = CryptoJS.AES.encrypt(
      documentString,
      SECRET_KEY
    ).toString();

    return encryptedDocument;
  } catch (error) {
    console.error("Encryption error:", error);
    return null;
  }
};

export const decryptDocument = (encryptedDocument) => {
  try {
    // Decrypt the document
    const bytes = CryptoJS.AES.decrypt(encryptedDocument, SECRET_KEY);

    // Convert back to original document
    const decryptedDocument = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));

    return decryptedDocument;
  } catch (error) {
    console.error("Decryption error:", error);
    return null;
  }
};

// Generate a unique document ID
export const generateDocumentId = () => {
  return CryptoJS.lib.WordArray.random(16).toString();
};
