import React, { useState } from "react";
import resourceService from "../../services/resource.service";

const AddResourceRequest = ({ subCityId }) => {
  const [formData, setFormData] = useState({
    sub_city_id: subCityId || 1, // Default to 1 if not provided
    category: "Equipment",
    item_name: "",
    quantity: 1,
    urgency_level: "Normal",
    reason: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      await resourceService.addResourceRequest(formData);
      setMessage({ type: "success", text: "Request submitted successfully!" });

      // Reset form fields except sub_city_id
      setFormData((prev) => ({
        ...prev,
        item_name: "",
        quantity: 1,
        reason: "",
      }));
    } catch (err) {
      setMessage({
        type: "danger",
        text: err.message || "Failed to submit request. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h3>Request Additional Resources</h3>

      {message.text && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          >
            <option value="Equipment">Equipment</option>
            <option value="Vehicles">Vehicles</option>
            <option value="Manpower">Manpower</option>
            <option value="Finance">Finance</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Specific Item Name</label>
          <input
            type="text"
            className="form-control"
            value={formData.item_name}
            onChange={(e) =>
              setFormData({ ...formData, item_name: e.target.value })
            }
            required
          />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Quantity</label>
            <input
              type="number"
              className="form-control"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Urgency</label>
            <select
              className="form-select"
              value={formData.urgency_level}
              onChange={(e) =>
                setFormData({ ...formData, urgency_level: e.target.value })
              }
            >
              <option value="Normal">Normal</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Reason</label>
          <textarea
            className="form-control"
            rows="3"
            value={formData.reason}
            onChange={(e) =>
              setFormData({ ...formData, reason: e.target.value })
            }
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Sending..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
};

export default AddResourceRequest;
