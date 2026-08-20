import React, { createContext, useContext, useState, useCallback } from "react";
import styles from "./RideContext.module.css";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const RideContext = createContext(null);

export const RideProvider = ({ children }) => {
  // Navigation & View State (matches UI recording flow)
  const [currentStep, setCurrentStep] = useState("HOME"); // 'AUTH' | 'HOME' | 'DRIVERS' | 'REVIEW' | 'TRACKING'
  const [selectedRole, setSelectedRole] = useState("RIDER"); // 'RIDER' | 'HOST'

  // Booking & Commute Details
  const [bookingDetails, setBookingDetails] = useState({
    pickup: "44 Street Town, Sector 5",
    destination: "Cyber City Tech Park",
    date: new Date().toISOString().split("T")[0],
    departureTime: "08:30 AM",
    seatsNeeded: 1,
    vehicleType: "car", // 'car' | 'bike'
    fareRange: [20, 100],
  });

  // Current Active Matched Ride
  const [activeRide, setActiveRide] = useState(null);

  // Authenticated User Profile
  const [userProfile, setUserProfile] = useState({
    id: "usr_102",
    name: "Lucas Nathan",
    email: "lucas@09gmail.com",
    phone: "+1 308.555.0121",
    rating: 4.9,
    verifiedCompany: "Tech Park HQ",
  });

  // Global Context Toast Notifications
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "info") => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  // Update pickup and destination easily
  const updateRoute = (pickup, destination) => {
    setBookingDetails((prev) => ({
      ...prev,
      pickup,
      destination,
    }));
  };

  // Reset entire booking lifecycle
  const resetBookingFlow = () => {
    setActiveRide(null);
    setCurrentStep("HOME");
  };

  return (
    <RideContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        selectedRole,
        setSelectedRole,
        bookingDetails,
        setBookingDetails,
        updateRoute,
        activeRide,
        setActiveRide,
        userProfile,
        setUserProfile,
        showToast,
        resetBookingFlow,
      }}
    >
      {children}

      {/* Global In-App Toast Alert Layer */}
      {toast && (
        <div className={`${styles.toastContainer} ${styles[toast.type]}`}>
          <div className={styles.toastContent}>
            {toast.type === "success" && (
              <CheckCircle2 size={18} className={styles.icon} />
            )}
            {toast.type === "error" && (
              <AlertCircle size={18} className={styles.icon} />
            )}
            {toast.type === "info" && (
              <Info size={18} className={styles.icon} />
            )}
            <span className={styles.toastMessage}>{toast.message}</span>
          </div>
          <button
            onClick={hideToast}
            className={styles.closeBtn}
            aria-label="Close Notification"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </RideContext.Provider>
  );
};

// Custom hook to consume context across components
export const useRide = () => {
  const context = useContext(RideContext);
  if (!context) {
    throw new Error("useRide must be used within a RideProvider");
  }
  return context;
};
