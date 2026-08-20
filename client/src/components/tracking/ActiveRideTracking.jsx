import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  ShieldAlert,
  Navigation,
  MapPin,
  Car,
  Bike,
  Clock,
  Star,
  CheckCircle,
  AlertTriangle,
  X,
} from "lucide-react";
import styles from "./ActiveRideTracking.module.css";
import { useRide } from "../../context/RideContext.jsx";

export const ActiveRideTracking = () => {
  const { activeRide, bookingDetails, setCurrentStep, showToast } = useRide();
  const [etaMinutes, setEtaMinutes] = useState(8);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showSosModal, setShowSosModal] = useState(false);

  // Simulated real-time ETA countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setEtaMinutes((prev) => (prev > 1 ? prev - 1 : 1));
    }, 45000);
    return () => clearInterval(timer);
  }, []);

  const handleCall = () => {
    showToast(`Calling host (${activeRide?.name || "Driver"})...`, "info");
  };

  const handleMessage = () => {
    showToast(`Opening chat with ${activeRide?.name || "Driver"}`, "info");
  };

  const handleConfirmCancel = () => {
    setShowCancelModal(false);
    showToast("Commute booking cancelled successfully", "info");
    setCurrentStep("HOME");
  };

  const handleTriggerSOS = () => {
    setShowSosModal(false);
    showToast(
      "Emergency SOS alert & live location dispatched to company security",
      "error",
    );
  };

  return (
    <div className={styles.container}>
      {/* Top Floating Navigation Header */}
      <div className={styles.floatingHeader}>
        <button
          className={styles.backBtn}
          onClick={() => setCurrentStep("HOME")}
        >
          <ArrowLeft size={20} />
        </button>
        <div className={styles.headerStatusBadge}>
          <span className={styles.liveDot} />
          <span>Live Commute Tracking</span>
        </div>
      </div>

      {/* Simulated Live Route Map Viewport */}
      <div className={styles.mapViewport}>
        <div className={styles.gridOverlay} />

        {/* Animated Polyline Route */}
        <svg className={styles.routeSvg} viewBox="0 0 400 300">
          <path
            d="M 60 70 Q 180 160 320 220"
            fill="none"
            stroke="#10b981"
            strokeWidth="5"
            strokeDasharray="8,8"
            className={styles.routeDash}
          />
        </svg>

        {/* Pickup Location Marker */}
        <div className={`${styles.pinMarker} ${styles.pickupMarker}`}>
          <div className={styles.markerBadge}>Pickup</div>
          <MapPin size={24} className={styles.pickupPinIcon} />
        </div>

        {/* Moving Driver Vehicle Beacon */}
        <div className={styles.driverBeacon}>
          <div className={styles.pulseRing} />
          <div className={styles.vehicleIconWrapper}>
            {bookingDetails.vehicleType === "bike" ? (
              <Bike size={20} color="#ffffff" />
            ) : (
              <Car size={20} color="#ffffff" />
            )}
          </div>
        </div>

        {/* Destination Location Marker */}
        <div className={`${styles.pinMarker} ${styles.destMarker}`}>
          <div className={styles.markerBadge}>Office</div>
          <Navigation size={22} className={styles.destPinIcon} />
        </div>
      </div>

      {/* Bottom Floating Details Sheet */}
      <div className={styles.sheetContainer}>
        {/* ETA & Status Strip */}
        <div className={styles.etaBar}>
          <div>
            <span className={styles.statusSub}>
              Host is arriving for pickup
            </span>
            <h2 className={styles.etaHeading}>
              Estimated {etaMinutes} Mins Away
            </h2>
          </div>
          <div className={styles.pinBox}>
            <span className={styles.pinTag}>OTP PIN</span>
            <span className={styles.pinValue}>4921</span>
          </div>
        </div>

        {/* Host & Vehicle Meta Information */}
        <div className={styles.driverCard}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatarLetter}>
              {activeRide?.name ? activeRide.name.charAt(0) : "W"}
            </div>
            <div className={styles.ratingBadge}>
              <Star size={11} fill="#f59e0b" color="#f59e0b" />
              <span>{activeRide?.rating || "4.9"}</span>
            </div>
          </div>

          <div className={styles.hostDetails}>
            <h4 className={styles.hostName}>
              {activeRide?.name || "William Jane"}
            </h4>
            <p className={styles.companyName}>
              {activeRide?.company || "Google Tech Park"}
            </p>
            <div className={styles.carPlate}>
              {activeRide?.carModel || "Honda City (White)"} •{" "}
              <span className={styles.plateNumber}>DL 09 CA 2026</span>
            </div>
          </div>

          <div className={styles.actionControls}>
            <button
              className={styles.actionBtn}
              onClick={handleMessage}
              title="Message"
            >
              <MessageSquare size={18} />
            </button>
            <button
              className={`${styles.actionBtn} ${styles.phoneBtn}`}
              onClick={handleCall}
              title="Call"
            >
              <Phone size={18} />
            </button>
          </div>
        </div>

        {/* Route Points Information */}
        <div className={styles.routeDetailsBox}>
          <div className={styles.routeStop}>
            <span className={styles.originDot} />
            <div className={styles.stopText}>
              <label>Pickup Location</label>
              <p>{bookingDetails.pickup || "44 Street Town, Sector 5"}</p>
            </div>
          </div>
          <div className={styles.routeConnector} />
          <div className={styles.routeStop}>
            <span className={styles.destDot} />
            <div className={styles.stopText}>
              <label>Destination (Office)</label>
              <p>{bookingDetails.destination || "Cyber City Tech Park"}</p>
            </div>
          </div>
        </div>

        {/* Safety & Cancellation Actions */}
        <div className={styles.footerActions}>
          <button
            className={styles.sosButton}
            onClick={() => setShowSosModal(true)}
          >
            <ShieldAlert size={16} />
            <span>Emergency SOS</span>
          </button>
          <button
            className={styles.cancelButton}
            onClick={() => setShowCancelModal(true)}
          >
            Cancel Ride
          </button>
        </div>
      </div>

      {/* Cancellation Confirmation Modal */}
      {showCancelModal && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <AlertTriangle color="#ef4444" size={28} />
              <h3>Cancel Commute?</h3>
            </div>
            <p className={styles.modalMessage}>
              Are you sure you want to cancel? Your colleague has already begun
              their route towards your pickup point.
            </p>
            <div className={styles.modalBtnGroup}>
              <button
                className={styles.modalKeepBtn}
                onClick={() => setShowCancelModal(false)}
              >
                Keep Booking
              </button>
              <button
                className={styles.modalCancelConfirmBtn}
                onClick={handleConfirmCancel}
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SOS Alert Modal */}
      {showSosModal && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <ShieldAlert color="#ef4444" size={32} />
              <h3>Emergency SOS</h3>
            </div>
            <p className={styles.modalMessage}>
              This will immediately send your live GPS route, driver details,
              and vehicle license number to workplace emergency response and
              emergency contacts.
            </p>
            <div className={styles.modalBtnGroup}>
              <button
                className={styles.modalKeepBtn}
                onClick={() => setShowSosModal(false)}
              >
                Dismiss
              </button>
              <button
                className={styles.sosConfirmBtn}
                onClick={handleTriggerSOS}
              >
                Send SOS Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
