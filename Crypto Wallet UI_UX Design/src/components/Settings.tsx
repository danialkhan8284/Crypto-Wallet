import { User, Bell, Lock, Globe, Palette, Shield, LogOut, Delete, Edit, Camera, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';

export function Settings() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [userData, setUserData] = useState<any>(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    fullName: '',
    email: ''
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [notifications, setNotifications] = useState({
    transactions: true,
    priceAlerts: true,
    newsletter: false,
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  // Password change states
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch user data');
      }

      if (data.success) {
        setUserData(data.user);
        setEditForm({
          fullName: data.user.fullName || '',
          email: data.user.email || ''
        });
        
        // Load profile image from backend with full URL
        if (data.user.profileImage) {
          const imageUrl = data.user.profileImage.startsWith('http') 
            ? data.user.profileImage 
            : `http://localhost:5000${data.user.profileImage}`;
          setProfileImage(imageUrl);
        }
        
        localStorage.setItem('userData', JSON.stringify(data.user));
      }

    } catch (err: any) {
      console.error('Error fetching user data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle file selection - FIXED
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.match('image.*')) {
      alert('Please select an image file (JPEG, PNG, etc.)');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }

    // Save file
    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Upload profile image to backend - FIXED
  const uploadProfileImage = async () => {
    if (!selectedFile) {
      alert('Please select an image first');
      return;
    }

    try {
      setUploading(true);
      
      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login again');
        return;
      }

      // Create FormData
      const formData = new FormData();
      formData.append('profilePicture', selectedFile);
      
      // Upload to backend
      const response = await fetch('http://localhost:5000/api/auth/upload-profile-picture', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to upload image');
      }

      if (data.success) {
        // Create full URL for the image
        const fullImageUrl = data.imageUrl.startsWith('http') 
          ? data.imageUrl 
          : `http://localhost:5000${data.imageUrl}`;
        
        // Update user data
        const updatedUserData = {
          ...userData,
          profileImage: fullImageUrl
        };
        
        setUserData(updatedUserData);
        setProfileImage(fullImageUrl);
        setPreviewImage(null);
        setSelectedFile(null);
        
        localStorage.setItem('userData', JSON.stringify(updatedUserData));
        
        // Clear file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        
        alert('Profile picture updated successfully!');
      }

    } catch (err: any) {
      console.error('Error uploading image:', err);
      alert(`Failed to upload image: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  // Remove profile image from backend
  const removeProfileImage = async () => {
    try {
      const confirmDelete = window.confirm('Are you sure you want to remove your profile picture?');
      
      if (!confirmDelete) return;

      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login again');
        return;
      }

      setLoading(true);

      const response = await fetch('http://localhost:5000/api/auth/profile-picture', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to remove profile picture');
      }

      if (data.success) {
        // Update user data
        const updatedUserData = { ...userData, profileImage: null };
        setUserData(updatedUserData);
        setProfileImage(null);
        
        localStorage.setItem('userData', JSON.stringify(updatedUserData));
        
        alert('Profile picture removed successfully!');
      }

    } catch (err: any) {
      console.error('Error removing profile picture:', err);
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Cancel image upload
  const cancelImageUpload = () => {
    setPreviewImage(null);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!userData?.fullName) return 'JD';
    return userData.fullName
      .split(' ')
      .map((word: string) => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Handle edit profile button click
  const handleEditButtonClick = () => {
    setIsEditing(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    try {
      const confirmDelete = window.confirm(
        'Are you sure you want to delete your account? This action cannot be undone.'
      );
      
      if (!confirmDelete) return;

      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      
      if (!token) {
        alert('No authentication token found. Please login again.');
        return;
      }

      setLoading(true);

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete account');
      }

      if (data.success) {
        localStorage.clear();
        sessionStorage.clear();
        alert('Account deleted successfully!');
        navigate('/login');
      }

    } catch (err: any) {
      console.error('Error deleting account:', err);
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    try {
      // Validation
      if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
        setPasswordError('All fields are required');
        return;
      }

      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        setPasswordError('New passwords do not match');
        return;
      }

      if (passwordForm.newPassword.length < 6) {
        setPasswordError('Password must be at least 6 characters long');
        return;
      }

      setPasswordError('');
      setLoading(true);

      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login again');
        return;
      }

      const response = await fetch('http://localhost:5000/api/auth/changePassword', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to change password');
      }

      if (data.success) {
        setPasswordSuccess('Password changed successfully!');
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
        
        // Auto close after 3 seconds
        setTimeout(() => {
          setShowChangePassword(false);
          setPasswordSuccess('');
        }, 3000);
      }

    } catch (err: any) {
      console.error('Error changing password:', err);
      setPasswordError(err.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelPasswordChange = () => {
    setShowChangePassword(false);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setPasswordError('');
    setPasswordSuccess('');
  };

  const handlePasswordInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (passwordError) setPasswordError('');
  };

  const handleEditProfile = async () => {
    try {
      if (!editForm.fullName.trim()) {
        alert('Full name is required');
        return;
      }

      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      
      if (!token) {
        alert('Please login again');
        return;
      }

      setLoading(true);

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName: editForm.fullName
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update profile');
      }

      if (data.success) {
        const updatedUserData = {
          ...userData,
          fullName: data.user.fullName,
          email: data.user.email || userData.email
        };
        
        localStorage.setItem('userData', JSON.stringify(updatedUserData));
        setUserData(updatedUserData);
        
        setIsEditing(false);
        alert('Profile updated successfully!');
      }

    } catch (err: any) {
      console.error('Error updating profile:', err);
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditForm({
      fullName: userData?.fullName || '',
      email: userData?.email || ''
    });
    setPreviewImage(null);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Format date
  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">Settings</h1>
          <p className="text-slate-400">Manage your account preferences and security</p>
        </div>

        {/* Profile Section */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl text-white">Profile Information</h2>
            </div>
            {!isEditing && (
              <button 
                onClick={handleEditButtonClick}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit Profile
              </button>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Profile Picture Section */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-purple-500/30">
                  {previewImage ? (
                    // Preview of selected image
                    <img 
                      src={previewImage} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                  ) : profileImage ? (
                    // Uploaded profile image
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : null}
                  
                  {/* Fallback to initials */}
                  {(!profileImage && !previewImage) && (
                    <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <span className="text-4xl text-white font-bold">
                        {getUserInitials()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Camera icon for uploading - Only show when editing */}
                {isEditing && (
                  <div className="relative">
                    <label
                      htmlFor="profile-picture-upload"
                      className="absolute bottom-0 right-0 w-12 h-12 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center border-4 border-slate-900 cursor-pointer transition-all hover:scale-105"
                      title="Change profile picture"
                    >
                      <Camera className="w-6 h-6 text-white" />
                    </label>

                    {/* Hidden file input */}
                    <input
                      id="profile-picture-upload"
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                )}

                {/* Remove button if image exists - Only show when editing */}
                {isEditing && (previewImage || profileImage) && (
                  <button
                    onClick={previewImage ? cancelImageUpload : removeProfileImage}
                    className="absolute top-0 right-0 w-10 h-10 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center border-4 border-slate-900 transition-all hover:scale-105"
                    title={previewImage ? "Cancel" : "Remove picture"}
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                )}
              </div>

              {/* Image upload info - Only show when editing and has preview */}
              {isEditing && previewImage && (
                <div className="mt-4 w-full max-w-xs">
                  <div className="text-sm text-green-400 mb-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    New image selected
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-xs text-slate-400">
                      File: {selectedFile?.name}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={uploadProfileImage}
                        disabled={uploading}
                        className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {uploading ? (
                          <span className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Uploading...
                          </span>
                        ) : 'Save Picture'}
                      </button>
                      <button
                        onClick={cancelImageUpload}
                        className="px-4 py-2 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* File upload button - Only show when editing and no preview */}
              {isEditing && !previewImage && (
                <div className="mt-4 w-full max-w-xs">
                  <label
                    htmlFor="profile-picture-upload"
                    className="block w-full px-4 py-2 bg-slate-800/50 border border-dashed border-white/10 hover:bg-white/5 text-slate-400 rounded-lg cursor-pointer text-center transition-colors"
                  >
                    Choose File
                  </label>
                  <p className="text-xs text-slate-500 mt-1 text-center">
                    Click camera icon or choose file
                  </p>
                </div>
              )}
            </div>
            
            {/* Profile Form */}
            <div className="flex-1 space-y-4">
              {/* Full Name Field */}
              <div>
                <div className="text-slate-400 text-sm mb-2">Full Name</div>
                {isEditing ? (
                  <input
                    type="text"
                    name="fullName"
                    value={editForm.fullName}
                    onChange={handleInputChange}
                    className="w-full p-3 bg-slate-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter full name"
                  />
                ) : (
                  <div className="text-white text-xl font-medium">{userData?.fullName || 'Not Available'}</div>
                )}
              </div>
              
              {/* Email Field */}
              <div>
                <div className="text-slate-400 text-sm mb-2">Email Address</div>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={editForm.email}
                    disabled
                    className="w-full p-3 bg-slate-800/30 border border-white/10 rounded-lg text-slate-400 cursor-not-allowed"
                    title="Email cannot be changed"
                  />
                ) : (
                  <div className="text-white text-xl font-medium">{userData?.email || 'Not Available'}</div>
                )}
              </div>
              
              {/* Read-only Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <div className="text-slate-400 text-sm mb-1">Account Created</div>
                  <div className="text-white font-medium">{formatDate(userData?.createdAt)}</div>
                </div>
                
                <div className="p-4 bg-slate-800/30 rounded-lg">
                  <div className="text-slate-400 text-sm mb-1">Wallet Balance</div>
                  <div className="text-white font-medium">
                    ${userData?.walletBalance?.toFixed(2) || '0.00'}
                  </div>
                </div>
              </div>
              
              {/* Wallet Address */}
              {userData?.walletAddress && (
                <div className="mt-4">
                  <div className="text-slate-400 text-sm mb-2">Wallet Address</div>
                  <div className="text-white font-mono text-sm bg-slate-800/50 p-3 rounded-lg break-all">
                    {userData.walletAddress}
                  </div>
                </div>
              )}
              
              {/* Edit Profile Buttons */}
              {isEditing && (
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={handleEditProfile}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Saving...
                      </span>
                    ) : 'Save Changes'}
                  </button>
                  <button 
                    onClick={handleCancelEdit}
                    className="px-6 py-3 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Edit Mode Instructions */}
          {isEditing && (
            <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <p className="text-sm text-blue-300">
                <span className="font-bold">Note:</span> 
                Edit your profile information. You can change your name and profile picture. 
                Email changes require verification and are not supported at this time.
              </p>
            </div>
          )}
        </div>

       


        {/* Notifications Section */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-purple-400" />
            <h2 className="text-xl text-white">Notifications</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white mb-1">Transaction Notifications</div>
                <div className="text-slate-400 text-sm">Get notified about your transactions</div>
              </div>
              <button
                onClick={() => setNotifications({ ...notifications, transactions: !notifications.transactions })}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications.transactions ? 'bg-purple-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    notifications.transactions ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white mb-1">Price Alerts</div>
                <div className="text-slate-400 text-sm">Receive alerts for price changes</div>
              </div>
              <button
                onClick={() => setNotifications({ ...notifications, priceAlerts: !notifications.priceAlerts })}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications.priceAlerts ? 'bg-purple-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    notifications.priceAlerts ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white mb-1">Newsletter</div>
                <div className="text-slate-400 text-sm">Stay updated with crypto news</div>
              </div>
              <button
                onClick={() => setNotifications({ ...notifications, newsletter: !notifications.newsletter })}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications.newsletter ? 'bg-purple-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    notifications.newsletter ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Security Section */}

<div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4">
  <div className="flex items-center gap-3 mb-4">
    <Shield className="w-5 h-5 text-purple-400" />
    <h2 className="text-xl text-white">Security</h2>
  </div>

  <div className="space-y-4">
    {/* Change Password Section */}
    {showChangePassword ? (
      <div className="p-4 bg-slate-800/30 rounded-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-slate-400" />
            <div>
              <div className="text-white mb-1">Change Password</div>
              <div className="text-slate-400 text-sm">Update your account password</div>
            </div>
          </div>
          <button 
            onClick={handleCancelPasswordChange}
            className="px-4 py-2 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
        
        {/* Password Form */}
        <div className="space-y-3">
          <div>
            <div className="text-slate-400 text-sm mb-1">Current Password</div>
            <input
              type="password"
              name="currentPassword"
              value={passwordForm.currentPassword}
              onChange={handlePasswordInputChange}
              className="w-full p-2 bg-slate-800/50 border border-white/10 rounded text-white"
              placeholder="Enter current password"
            />
          </div>
          
          <div>
            <div className="text-slate-400 text-sm mb-1">New Password</div>
            <input
              type="password"
              name="newPassword"
              value={passwordForm.newPassword}
              onChange={handlePasswordInputChange}
              className="w-full p-2 bg-slate-800/50 border border-white/10 rounded text-white"
              placeholder="Enter new password"
            />
          </div>
          
          <div>
            <div className="text-slate-400 text-sm mb-1">Confirm New Password</div>
            <input
              type="password"
              name="confirmPassword"
              value={passwordForm.confirmPassword}
              onChange={handlePasswordInputChange}
              className="w-full p-2 bg-slate-800/50 border border-white/10 rounded text-white"
              placeholder="Confirm new password"
            />
          </div>
          
          {/* Error and Success Messages */}
          {passwordError && (
            <div className="p-2 bg-red-500/10 border border-red-500/20 rounded">
              <p className="text-sm text-red-400">{passwordError}</p>
            </div>
          )}
          
          {passwordSuccess && (
            <div className="p-2 bg-green-500/10 border border-green-500/20 rounded">
              <p className="text-sm text-green-400">{passwordSuccess}</p>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            <button 
              onClick={handlePasswordChange}
              disabled={loading}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Changing...' : 'Change Password'}
            </button>
            <button 
              onClick={handleCancelPasswordChange}
              className="px-4 py-2 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    ) : (
      <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
        <div className="flex items-center gap-3">
          <Lock className="w-5 h-5 text-slate-400" />
          <div>
            <div className="text-white mb-1">Change Password</div>
            <div className="text-slate-400 text-sm">Update your account password</div>
          </div>
        </div>
        <button 
          onClick={() => setShowChangePassword(true)}
          className="px-4 py-2 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-colors"
        >
          Change
        </button>
      </div>
    )}

    {/* Two-Factor Authentication Section */}
    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
      <div className="flex items-center gap-3">
        <Shield className="w-5 h-5 text-slate-400" />
        <div>
          <div className="text-white mb-1">Two-Factor Authentication</div>
          <div className="text-slate-400 text-sm">Add an extra layer of security</div>
        </div>
      </div>
      <button
        onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          twoFactorEnabled ? 'bg-purple-500' : 'bg-slate-700'
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            twoFactorEnabled ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  </div>
</div>

        {/* Preferences Section */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-5 h-5 text-purple-400" />
            <h2 className="text-xl text-white">Preferences</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-white mb-1">Language</div>
                  <div className="text-slate-400 text-sm">English (US)</div>
                </div>
              </div>
              <button 
              className="px-4 py-2 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-colors">
                Change
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Palette className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-white mb-1">Currency</div>
                  <div className="text-slate-400 text-sm">USD ($)</div>
                </div>
              </div>
              <button className="px-4 py-2 bg-slate-800/50 border border-white/10 hover:bg-white/5 text-white rounded-lg transition-colors">
                Change
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 space-y-4">
          <h2 className="text-xl text-red-400 mb-4">Danger Zone</h2>
          
          <div className="space-y-3">
            <button 
              onClick={handleLogout}
              className="w-full py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Log Out
            </button>
            
            <button 
              onClick={handleDeleteAccount}
              disabled={loading}
              className={`w-full py-3 bg-slate-800/50 border border-red-500/20 hover:bg-red-500/10 text-red-400 justify-center rounded-lg transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Deleting...' : 'Delete Account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}