// AccountPage.jsx
import React, { useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import '../styles/AccountPage.css';

const DEFAULT_USER = {
  name: 'Guest User',
  email: 'guest@example.com',
  bio: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
  avatarUrl: null,
};

function getInitials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function AccountPage() {
  const USER = {
    ...DEFAULT_USER,
    name: localStorage.getItem('userName') || DEFAULT_USER.name,
    email: localStorage.getItem('userEmail') || DEFAULT_USER.email,
  };

  const [photoUrl, setPhotoUrl] = useState(USER.avatarUrl);
  const fileInputRef = useRef(null);

  const handleCameraClick = () => fileInputRef.current.click();
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (photoUrl && photoUrl.startsWith('blob:')) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
  };

  return (
    <div className="ac-page">
      <div className="ac-card">

        {/* Header */}
        <div className="ac-header">
          <h2 className="ac-title">Account Settings</h2>
        </div>

        {/* Body */}
        <div className="ac-body">

          {/* Profile Row */}
          <div className="ac-profile-row">
            <div className="ac-avatar-wrap">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              {photoUrl ? (
                <img src={photoUrl} alt={USER.name} className="ac-avatar-img" />
              ) : (
                <div className="ac-avatar-fallback">{getInitials(USER.name)}</div>
              )}
              <button className="ac-camera-btn" onClick={handleCameraClick}>
                <Camera size={12} color="#fff" strokeWidth={2.5} />
              </button>
            </div>

            <div className="ac-user-info">
              <p className="ac-user-name">{USER.name}</p>
              <p className="ac-user-email">{USER.email}</p>
            </div>
          </div>

          {/* Bio */}
          <p className="ac-bio">{USER.bio}</p>

          {/* Placeholder dashed box */}
          <div className="ac-placeholder" />

        </div>
      </div>
    </div>
  );
}

export default AccountPage;
