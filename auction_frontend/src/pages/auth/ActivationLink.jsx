// ActivationLinkPage.jsx
import React from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import './ActivationLink.css';

const ActivationLink = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');

  return (
    <div className="activation-container">
      <div className="activation-card">
        <h2 className="activation-title">Registration Successful!</h2>
        <p className="activation-message">
          Please check your email <strong>{email ? email : undefined}</strong> to confirm your registration.
        </p>
        <p className="activation-note">Click the link in the email to activate your account.</p>
      </div>
    </div>
  );
};

export default ActivationLink;
