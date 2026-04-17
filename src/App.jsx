import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    pincode: ''
  });

  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let tempErrors = {};
    
    // Name Validation
    if (!formData.fullName.trim()) tempErrors.fullName = "Full Name is required";
    
    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) tempErrors.email = "Valid email required (@ and .)";
    
    // Phone Validation (Exactly 10 digits)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phone)) tempErrors.phone = "Phone must be exactly 10 digits";
    
    // Address Validation
    if (!formData.address.trim()) tempErrors.address = "Address is required";
    
    // Pincode Validation (Exactly 6 digits)
    const pinRegex = /^\d{6}$/;
    if (!pinRegex.test(formData.pincode)) tempErrors.pincode = "Pincode must be exactly 6 digits";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSuccess(true);
      // Reset form on success
      setFormData({ fullName: '', email: '', phone: '', address: '', pincode: '' });
      setErrors({});
    } else {
      setIsSuccess(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for that specific field as user types
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  return (
    <div className="checkout-wrapper">
      <div className="checkout-card">
        <header>
          <h2>Secure Checkout</h2>
          <p>Complete your details to place the order</p>
        </header>

        {isSuccess ? (
          <div className="success-screen">
            <div className="success-icon">✓</div>
            <h3>Order Successful!</h3>
            <p>Your order has been placed successfully.</p>
            <button className="reset-btn" onClick={() => setIsSuccess(false)}>Place New Order</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" name="fullName" placeholder="James Miller"
                value={formData.fullName} onChange={handleChange}
                className={errors.fullName ? 'input-error' : ''}
              />
              {errors.fullName && <span className="error-text">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" name="email" placeholder="james@example.com"
                value={formData.email} onChange={handleChange}
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input 
                  type="tel" name="phone" placeholder="10-digit number"
                  value={formData.phone} onChange={handleChange}
                  className={errors.phone ? 'input-error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>Pincode</label>
                <input 
                  type="text" name="pincode" placeholder="6-digit code"
                  value={formData.pincode} onChange={handleChange}
                  className={errors.pincode ? 'input-error' : ''}
                />
                {errors.pincode && <span className="error-text">{errors.pincode}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>Shipping Address</label>
              <textarea 
                name="address" placeholder="Apartment, Street, Landmark"
                value={formData.address} onChange={handleChange}
                className={errors.address ? 'input-error' : ''}
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>

            <button type="submit" className="place-order-btn">Place Order</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;