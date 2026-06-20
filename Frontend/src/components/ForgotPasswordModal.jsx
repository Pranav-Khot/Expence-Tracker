import React, { useEffect, useMemo, useState } from "react";
import Modal from "react-modal";
import axios from "axios";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, X } from "lucide-react";
import { forgotPasswordStyles as styles } from "../assets/dummyStyles";
import { API_BASE } from "../config/api";

Modal.setAppElement("#root");

const STEP_TITLES = {
  request: "Forgot Password",
  verify: "Verify OTP",
  reset: "Create New Password",
};

const normalizeResetToken = (payload) =>
  payload?.resetToken ||
  payload?.token ||
  payload?.verificationToken ||
  payload?.data?.resetToken ||
  payload?.data?.token ||
  payload?.data?.verificationToken ||
  "";

const ForgotPasswordModal = ({
  isOpen,
  onClose,
  initialEmail = "",
  apiBaseUrl = API_BASE,
  sourceLabel = "Login",
  onResetSuccess,
}) => {
  const [step, setStep] = useState("request");
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (isOpen) {
      setEmail(initialEmail || "");
      setStep("request");
      setOtp("");
      setResetToken("");
      setNewPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
      setError("");
      setSuccess("");
    }
  }, [isOpen, initialEmail]);

  const subtitle = useMemo(() => {
    if (step === "request") {
      return `Enter your email to receive a one-time OTP for password reset from ${sourceLabel}.`;
    }
    if (step === "verify") {
      return "Enter the OTP sent to your email address to continue.";
    }
    return "Set a new password after OTP verification.";
  }, [sourceLabel, step]);

  const handleRequestOtp = async () => {
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await axios.post(
        `${apiBaseUrl}/user/forgot-password/request`,
        { email: email.trim() },
        { headers: { "Content-Type": "application/json" } },
      );

      setSuccess(
        res.data?.message || "If this email exists, an OTP has been sent.",
      );
      setStep("verify");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Failed to send OTP. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!email.trim() || !otp.trim()) {
      setError("Email and OTP are required.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await axios.post(
        `${apiBaseUrl}/user/forgot-password/verify-otp`,
        {
          email: email.trim(),
          otp: otp.trim(),
        },
        { headers: { "Content-Type": "application/json" } },
      );

      const token = normalizeResetToken(res.data);
      setResetToken(token);
      setSuccess(res.data?.message || "OTP verified successfully.");
      setStep("reset");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "OTP verification failed.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      setError("Please enter and confirm the new password.");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const payload = {
        email: email.trim(),
        otp: otp.trim(),
        newPassword,
      };

      if (resetToken) {
        payload.resetToken = resetToken;
        payload.verificationToken = resetToken;
      }

      const res = await axios.post(
        `${apiBaseUrl}/user/forgot-password/reset`,
        payload,
        { headers: { "Content-Type": "application/json" } },
      );

      setSuccess(res.data?.message || "Password updated successfully.");
      onResetSuccess?.(email.trim());
      setTimeout(() => {
        onClose?.();
      }, 900);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Failed to reset password.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const renderRequestStep = () => (
    <div className="space-y-4">
      <div>
        <label className={styles.label}>Email Address</label>
        <div className={styles.inputContainer}>
          <Mail className={styles.inputIcon} />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            placeholder="your@example.com"
            disabled={loading}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={handleRequestOtp}
        className={styles.primaryButton}
        disabled={loading}
      >
        {loading ? "Sending OTP..." : "Send OTP"}
      </button>
    </div>
  );

  const renderVerifyStep = () => (
    <div className="space-y-4">
      <div>
        <label className={styles.label}>Email Address</label>
        <div className={styles.inputContainer}>
          <Mail className={styles.inputIcon} />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            placeholder="your@example.com"
            disabled={loading}
          />
        </div>
      </div>
      <div>
        <label className={styles.label}>OTP Code</label>
        <div className={styles.inputContainer}>
          <ShieldCheck className={styles.inputIcon} />
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className={styles.input}
            placeholder="Enter 6-digit OTP"
            disabled={loading}
          />
        </div>
      </div>
      <div className={styles.secondaryActions}>
        <button
          type="button"
          onClick={handleVerifyOtp}
          className={styles.primaryButton}
          disabled={loading}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
        <button
          type="button"
          onClick={handleRequestOtp}
          className={styles.secondaryButton}
          disabled={loading}
        >
          Resend OTP
        </button>
      </div>
    </div>
  );

  const renderResetStep = () => (
    <div className="space-y-4">
      <div>
        <label className={styles.label}>New Password</label>
        <div className={styles.inputContainer}>
          <Lock className={styles.inputIcon} />
          <input
            type={showPassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={styles.passwordInput}
            placeholder="Enter new password"
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className={styles.passwordToggle}
            disabled={loading}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <div>
        <label className={styles.label}>Confirm Password</label>
        <div className={styles.inputContainer}>
          <Lock className={styles.inputIcon} />
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={styles.passwordInput}
            placeholder="Confirm new password"
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className={styles.passwordToggle}
            disabled={loading}
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <div className={styles.secondaryActions}>
        <button
          type="button"
          onClick={handleResetPassword}
          className={styles.primaryButton}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
        <button
          type="button"
          onClick={() => setStep("verify")}
          className={styles.secondaryButton}
          disabled={loading}
        >
          Back
        </button>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={() => !loading && onClose?.()}
      contentLabel="Forgot password"
      className={styles.modalShell}
      overlayClassName={styles.overlay}
      shouldCloseOnEsc={!loading}
      shouldCloseOnOverlayClick={!loading}
    >
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <div>
            <h3 className={styles.title}>{STEP_TITLES[step]}</h3>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onClose?.()}
            className={styles.closeButton}
            disabled={loading}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className={styles.stepper}>
          <div className={styles.stepItem(step === "request" || step === "verify" || step === "reset")}>1. Email</div>
          <div className={styles.stepItem(step === "verify" || step === "reset")}>2. OTP</div>
          <div className={styles.stepItem(step === "reset")}>3. New Password</div>
        </div>

        {error && <div className={styles.errorBox}>{error}</div>}
        {success && <div className={styles.successBox}>{success}</div>}

        {step === "request" && renderRequestStep()}
        {step === "verify" && renderVerifyStep()}
        {step === "reset" && renderResetStep()}
      </div>
    </Modal>
  );
};

export default ForgotPasswordModal;
