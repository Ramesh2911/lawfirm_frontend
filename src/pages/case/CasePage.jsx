import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import {
  API_CASE_ALL_LIST,
  API_CASE_LIST,
  API_CREATE_CASE
}
  from "../../utils/Api";
import { toast, ToastContainer } from "react-toastify";

const CasePage = () => {

  const userData = JSON.parse(localStorage.getItem("user") || "{}");

  const [showModal, setShowModal] = useState(false);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    case_name: "",
    description: "",
    price: "",
    preferred_contact: "",
    contact_value: "",
  });

  const caseTypes = [
    { label: "Civil Litigation", value: "Civil Litigation" },
    { label: "Criminal Defense", value: "Criminal Defense" },
    { label: "Family Law", value: "Family Law" },
    { label: "Business Consultation", value: "Business Consultation" },
  ];

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    setLoading(true);

    try {
      const apiUrl =
        userData.role === "lawyer" ? API_CASE_ALL_LIST : API_CASE_LIST;

      const response = await fetch(apiUrl, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch cases");

      const result = await response.json();

      if (result.status) {
        setCases(result.data || []);
      } else {
        setCases([]);
        toast.info(result.message);
      }
    } catch (error) {
      console.error(error);
      setCases([]);
      toast.error("Error fetching cases");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "preferred_contact") {
      setFormData({
        ...formData,
        preferred_contact: value,
        contact_value: "",
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const dataToSend = {
        ...formData,
        lawyer_id: 2,
        status: 0,
      };

      const response = await fetch(API_CREATE_CASE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${userData.token}`,
        },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      toast.success(result.message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      setFormData({
        case_name: "",
        description: "",
        price: "",
        preferred_contact: "",
        contact_value: "",
      });
      setShowModal(false);
      fetchCases();
    } catch (error) {
      console.error("Error creating case:", error);
    }
  };

  const onCancel = () => setShowModal(false);

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(cases.length / pageSize);

  const paginatedData = cases.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
          <h2 className="text-xl font-semibold">Case List</h2>

          {userData?.role === "client" && (
            <button
              className="flex items-center justify-center bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition"
              onClick={() => setShowModal(true)}
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Case
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-2">
          <div>
            <label className="mr-2 text-sm text-gray-600">Show</label>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border rounded px-2 py-1"
            >
              {[10, 50, 100, 500].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span className="ml-2 text-sm text-gray-600">entries</span>
          </div>

          <p className="text-sm text-gray-600">
            Total Records: {cases.length}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border text-left">Case Name</th>
                <th className="px-4 py-2 border text-left">Description</th>
                {/* <th className="px-4 py-2 border text-left">Client Name</th> */}
                <th className="px-4 py-2 border text-left">Budget</th>
                <th className="px-4 py-2 border text-left">Status</th>
                <th className="px-4 py-2 border text-left">Created Date</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-4">Loading...</td></tr>
              ) : paginatedData.length > 0 ? (
                paginatedData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border">{item.case_name}</td>
                    <td className="px-4 py-2 border">{item.description}</td>
                    {/* <td className="px-4 py-2 border">{item.client}</td> */}
                    <td className="px-4 py-2 border">{`₹${item.price}`}
                    </td>
                    <td className="px-4 py-2 border">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold
      ${item.status === 0
                            ? "bg-yellow-100 text-yellow-700"
                            : item.status === 1
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }
    `}
                      >
                        {item.status === 0
                          ? "Pending"
                          : item.status === 1
                            ? "Approved"
                            : "Rejected"
                        }
                      </span>
                    </td>
                    <td className="px-4 py-2 border">
                      <div>{new Date(item.created_at).toLocaleDateString()}</div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={5} className="text-center py-4">No case found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
            <h2 className="text-xl font-semibold mb-4">Add New Case</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Case Name
                </label>
                <select
                  name="case_name"
                  value={formData.case_name || ""}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">Select Case Name</option>
                  {caseTypes.map((item, index) => (
                    <option key={index} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Case Description
                </label>
                <textarea
                  name="description"
                  value={formData.description || ""}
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
                  type="text"
                  name="price"
                  value={formData.price || ""}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, "");
                    setFormData({ ...formData, price: value });
                  }}
                  required
                  inputMode="numeric"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Preferred Contact Method
                </label>

                <div className="flex gap-4">
                  {["email", "phone", "whatsapp"].map((method) => (
                    <label key={method} className="inline-flex items-center">
                      <input
                        type="radio"
                        name="preferred_contact"
                        value={method}
                        checked={formData.preferred_contact === method}
                        onChange={handleChange}
                        className="text-accent"
                      />
                      <span className="ml-2 capitalize">{method}</span>
                    </label>
                  ))}
                </div>

                {formData.preferred_contact && (
                  <div className="mt-4">
                    <label className="block text-gray-700 text-sm font-medium mb-1">
                      {formData.preferred_contact === "email"
                        ? "Email Address"
                        : "Mobile Number"}
                    </label>

                    <input
                      type={formData.preferred_contact === "email" ? "email" : "text"}
                      value={formData.contact_value}
                      onChange={(e) => {
                        let value = e.target.value;

                        if (
                          formData.preferred_contact === "phone" ||
                          formData.preferred_contact === "whatsapp"
                        ) {
                          value = value.replace(/[^0-9]/g, "");
                        }

                        setFormData({ ...formData, contact_value: value });
                      }}
                      required
                      inputMode={
                        formData.preferred_contact === "email" ? "email" : "numeric"
                      }
                      maxLength={
                        formData.preferred_contact === "email" ? undefined : 10
                      }
                      placeholder={
                        formData.preferred_contact === "email"
                          ? "example@email.com"
                          : formData.preferred_contact === "phone"
                            ? "9876543210"
                            : "8976543210"
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                    />

                  </div>
                )}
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
        </div>
      )}
    </>
  );
};

export default CasePage;
