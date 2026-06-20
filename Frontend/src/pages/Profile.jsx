// import React, { useCallback, useEffect, useState } from 'react'
import React, { 
  useCallback, 
  useEffect, 
  useState,
  memo          // ← Add this
} from 'react';
import { profileStyles } from '../assets/dummyStyles'
import Modal from 'react-modal'
import { Eye, EyeOff ,User , Lock, X} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {toast, ToastContainer} from "react-toastify"
import axios from 'axios';
import ForgotPasswordModal from '../components/ForgotPasswordModal';
import { API_BASE } from '../config/api';

Modal.setAppElement('#root');
// Move PasswordInput component outside of ProfilePage to prevent recreation on every render
const PasswordInput = memo(({ name, label, value, error, showField, onToggle, onChange, disabled }) => (
  <div>
    <label className={profileStyles.passwordLabel}>
      {label}
    </label>
    <div className={profileStyles.passwordContainer}>
      <input
        type={showField ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        className={`${profileStyles.inputWithError} ${
          error ? 'border-red-300' : 'border-gray-200'
        }`}
        placeholder={`Enter ${label.toLowerCase()}`}
        disabled={disabled}
        // Add key prop to help React identify the input
        key={`password-input-${name}`}
      />
      <button
        type="button"
        onClick={onToggle}
        className={profileStyles.passwordToggle}
        disabled={disabled}
      >
        {showField ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
      </button>
    </div>
    {error && (
      <p className={profileStyles.errorText}>{error}</p>
    )}
  </div>
));


const Profile = ({ onUpdateProfile, onLogout }) => {
    const navigate = useNavigate();
  const [user, setUser] = useState({ 
    name: '', 
    email: '',
    joinDate: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [tempUser, setTempUser] = useState({ ...user });
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const getAuthToken = useCallback(()=> localStorage.getItem('token'),[])
  // API request 

  const handleApiRequest = useCallback(async(method, endpoint , data = null) =>{
    const token = getAuthToken();
    if(!token){
        navigate("/login");
        return null;
    }
    try {
        setLoading(true);
        const config = {
            method,
            url : `${API_BASE}${endpoint}`,
            headers : {Authorization : `Bearer ${token}`} ,


        }
        if(data) config.data = data;
        const response = await axios(config)
        return response.data;

    } catch (error) {
        console.error(`${method} request error :` ,error)

        if(error.response ?. status === 400) {
            navigate("/login")
        }
        throw error;
    } finally {
        setLoading(false)

    }
  },[getAuthToken, navigate])


  // to fetch the current user

  useEffect(()=>{
    const fetchUserData = async () =>{
        try {
            const data =await handleApiRequest("get", "/user/me");
            if(data) {
                const userData = data.user || data;
                setUser(userData);
                setTempUser(userData)
            }
        } catch {
            toast.error("Failed to load user data"); 
        }
    };
    fetchUserData();
  },[handleApiRequest])
    

  // input change 


    // Input change handlers
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setTempUser(prev => ({ ...prev, [name]: value }));
  }, []);

  const handlePasswordChange = useCallback((e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    setPasswordErrors(prev => ({ ...prev, [name]: '' }));
  }, []);

  // Password visibility toggle
  const togglePasswordVisibility = useCallback((field) => {
    setShowPassword(prev => ({ ...prev, [field]: !prev[field] }));
  }, []);

  // save profile 
  const handleSaveProfile = async () =>{
    try {
        const data = await handleApiRequest("put","/user/profile", tempUser);
        if(data) {
            const updatedUser = data.user || data;
            setUser(updatedUser);
            setEditMode(false);

            onUpdateProfile?.(updatedUser);
            toast.success('Profile updated Successfully.')

        }
    } catch (err) {
        console.error(err.response?.data?.message || "Failed to update profile")
        
    }
  }

  const handleCacelEdit = useCallback(()=>{
    setTempUser(user);
    setEditMode(false);

  },[user])

  // password validation 
   // Password validation
  const validatePassword = useCallback(() => {
    const errors = {};
    if (!passwordData.current) errors.current = 'Current password is required';
    if (!passwordData.new) {
      errors.new = 'New password is required';
    } else if (passwordData.new.length < 8) {
      errors.new = 'Password must be at least 8 characters';
    }
    if (passwordData.new !== passwordData.confirm) {
      errors.confirm = 'Passwords do not match';
    }
    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  }, [passwordData]);


  // to change password 
  const handlePasswordSubmit = async (e) =>{
       e.preventDefault();
    if(!validatePassword()) return;

    try {
        await handleApiRequest("put","/user/password",{
            currentPassword : passwordData.current,
            newPassword : passwordData.new,
        });
        toast.success("Password change Successfuly");
        setShowPasswordModal(false);
        setPasswordData({current: "", new: "", confirm: ""});
        setPasswordErrors({});

        // reset password visibility
        setShowPassword({current : false , new : false , confirm : false});

    } catch (error) {
        console.error(error.response?.data?.message || "Failed to change password")
        
    }

  };

  const handleLogout = useCallback(()=>{
    onLogout?.();
    navigate("/signup");
  },[onLogout, navigate]);

  const closePasswordModal = useCallback(()=>{
    if(!loading){
           setShowPasswordModal(false);
        setPasswordData({current: "", new: "", confirm: ""});
        setPasswordErrors({});

        // reset password visibility
        setShowPassword({current : false , new : false , confirm : false});

    }

  },[loading])


  return (
    <div className={profileStyles.container}>
         <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className={profileStyles.mainContainer}>
        <div className={profileStyles.header}>
            <div className={profileStyles.avatar}>
                <User className={profileStyles.avatarIcon} />
            </div>
            <h1 className={profileStyles.userName}>
                {user.name || 'Loading...'}
            </h1>
            <p className={profileStyles.userEmail}>
                {user.email || "Loading..."}
            </p>
        </div>


        
        <div className={profileStyles.content}>
            <div className={profileStyles.grid}>
                <div className={profileStyles.card}>
                    <div className={profileStyles.sectionHeader}>
                        <h2 className={profileStyles.cardTitle}>
                            <User className={profileStyles.icon}
                            />
                            Personal Information
                        </h2>
                        {!editMode && (
                            <button onClick={() => setEditMode(true)} className={profileStyles.editButton}
                            disabled={loading}
                            >
                                {loading ? "Loading.." : "Edit"}
                            </button>
                        )}
                    </div>
                    {editMode ? (
                        <div className={profileStyles.formStack}>
                            <div>
                                <label htmlFor="" className={profileStyles.label}>Full Name</label>
                                <input type="text" name="name" id=""  value={tempUser.name}
                                onChange={handleInputChange} className={profileStyles.input} disabled ={loading}/>
                            </div>

                             <div>
                                <label htmlFor="" className={profileStyles.label}>Email Address</label>
                                <input type="email" name="email" id=""  value={tempUser.email}
                                onChange={handleInputChange} className={profileStyles.input} disabled ={loading}/>
                            </div>

                            <div className={profileStyles.actionsRow}>
                                <button onClick={handleSaveProfile} className={profileStyles.buttonPrimary}
                                disabled ={loading}>
                                    {loading? "Saving..." : " Save Changes"}
                                </button>
                                <button onClick={handleCacelEdit} className={profileStyles.buttonSecondary}
                                disabled={loading}>
                                    Cancel
                                </button>


                            </div>
                            </div>
                    ) : (
                        <div className={profileStyles.formStack}> 
                        <div>
                            <p className={profileStyles.label}>
                            Full Name
                            </p>

                            <p className={profileStyles.infoValue}>
                                {user.name}
                            </p>
                        </div>
                        <div>
                            <p className={profileStyles.label}>
                                Email Address
                            </p>
                            <p className={profileStyles.infoValue}>
                                {user.email}
                            </p>
                        </div>

                        </div>
                    )}
                </div>

                <div className={profileStyles.card}>
                    <h2 className={profileStyles.cardTitle}>
                        <Lock className={profileStyles.icon} />
                        Account Security
                    </h2>
                    <div className={profileStyles.securityStack}>
                        <div className={profileStyles.securityItem}>
                            <div>
                                <p className={profileStyles.securityText}> 
                                Password
                                </p>
                            </div>
                            <button onClick={()=> setShowPasswordModal(true)} 
                                className={profileStyles.changeButton} disabled={loading}  >
                                  change
                            </button>
                        </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowForgotPasswordModal(true)}
                      className={profileStyles.forgotPasswordButton}
                      disabled={loading}
                    >
                      Reset via OTP
                    </button>
                    <button onClick={handleLogout} className={`${profileStyles.buttonPrimary} ${profileStyles.logoutButton}`}
                    disabled={loading}>
                        {loading ? "Processing..." : "Logout"}
                    </button>

                </div>

            </div>

        </div>

      </div>

  

      {/* Change Password Modal */}
      <Modal
        isOpen={showPasswordModal}
        onRequestClose={closePasswordModal}
        contentLabel="Change Password"
        className={profileStyles.modalShell}
        overlayClassName={profileStyles.modalOverlay}
        // Prevent unnecessary re-renders
        shouldCloseOnOverlayClick={!loading}
        shouldCloseOnEsc={!loading}
      >
        <div className={profileStyles.modalContent}>
          <div className={profileStyles.modalHeader}>
            <h3 className={profileStyles.modalTitle}>Change Password</h3>
            <button 
              onClick={closePasswordModal}
              className={profileStyles.modalCloseButton}
              disabled={loading}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <form onSubmit={handlePasswordSubmit} className={profileStyles.modalForm}>
            <PasswordInput
              name="current"
              label="Current Password"
              value={passwordData.current}
              error={passwordErrors.current}
              showField={showPassword.current}
              onToggle={() => togglePasswordVisibility('current')}
              onChange={handlePasswordChange}
              disabled={loading}
            />
            
            <PasswordInput
              name="new"
              label="New Password"
              value={passwordData.new}
              error={passwordErrors.new}
              showField={showPassword.new}
              onToggle={() => togglePasswordVisibility('new')}
              onChange={handlePasswordChange}
              disabled={loading}
            />
            
            <PasswordInput
              name="confirm"
              label="Confirm New Password"
              value={passwordData.confirm}
              error={passwordErrors.confirm}
              showField={showPassword.confirm}
              onToggle={() => togglePasswordVisibility('confirm')}
              onChange={handlePasswordChange}
              disabled={loading}
            />
            
            <div className={profileStyles.modalActions}>
              <button
                type="submit"
                className={profileStyles.buttonPrimary}
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
              <button
                type="button"
                onClick={closePasswordModal}
                className={profileStyles.buttonSecondary}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </Modal>

        <ForgotPasswordModal
        isOpen={showForgotPasswordModal}
        onClose={() => setShowForgotPasswordModal(false)}
        initialEmail={user.email}
        apiBaseUrl={API_BASE}
        sourceLabel="Profile"
        onResetSuccess={() => {
          setShowForgotPasswordModal(false);
          toast.success("Password reset completed.");
        }}
      />
   

      
    </div>
  )
}

export default Profile
