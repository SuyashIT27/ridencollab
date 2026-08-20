import React, { useState } from "react";
import { CheckCircle2, CreditCard, Shield, X } from "lucide-react";
import styles from "./ReviewBookingModal.module.css";
import { useRide } from "../../context/RideContext";

export const ReviewBookingModal = () => {
  const { setCurrentStep, activeRide } = useRide();
  const [confirmed, setConfirmed] = useState(false);

  const handlePayment = () => {
    setConfirmed(true);
    setTimeout(() => {
      setCurrentStep("TRACKING");
    }, 1800);
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalSheet}>
        {!confirmed ? (
          <>
            <div className={styles.header}>
              <h3>Confirm Commute Share</h3>
              <button
                onClick={() => setCurrentStep("DRIVERS")}
                className={styles.closeBtn}
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.fareBreakdown}>
              <div className={styles.row}>
                <span>Fuel Cost Contribution</span>
                <span>${activeRide?.fare || 45}.00</span>
              </div>
              <div className={styles.row}>
                <span>Platform Collab Fee</span>
                <span>$2.00</span>
              </div>
              <div className={`${styles.row} ${styles.total}`}>
                <span>Total Amount</span>
                <span>${(activeRide?.fare || 45) + 2}.00</span>
              </div>
            </div>

            <div className={styles.paymentMethod}>
              <CreditCard size={20} color="#10b981" />
              <div>
                <p className={styles.payTitle}>Corporate Commute Wallet</p>
                <p className={styles.paySub}>Auto-reimbursable</p>
              </div>
            </div>

            <button className={styles.payBtn} onClick={handlePayment}>
              Confirm & Book Seat
            </button>
          </>
        ) : (
          <div className={styles.successState}>
            <CheckCircle2 size={64} className={styles.successIcon} />
            <h3>Seat Reserved!</h3>
            <p>Notifying {activeRide?.name} to prepare pickup.</p>
          </div>
        )}
      </div>
    </div>
  );
};
