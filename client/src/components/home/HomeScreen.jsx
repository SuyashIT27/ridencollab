import React from "react";
import {
  MapPin,
  Navigation,
  Car,
  Bike,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import styles from "./HomeScreen.module.css";
import { useRide } from "../../context/RideContext";

export const HomeScreen = () => {
  const {
    setCurrentStep,
    bookingDetails,
    setBookingDetails,
    selectedRole,
    setSelectedRole,
  } = useRide();

  return (
    <div className={styles.container}>
      {/* Top Header */}
      <div className={styles.header}>
        <div className={styles.profileMeta}>
          <div className={styles.avatar}>JD</div>
          <div>
            <span className={styles.greeting}>Daily Office Pool</span>
            <h3 className={styles.userName}>Ride & Collab</h3>
          </div>
        </div>
        <div className={styles.roleToggle}>
          <button
            className={selectedRole === "RIDER" ? styles.activeRole : ""}
            onClick={() => setSelectedRole("RIDER")}
          >
            Find Lift
          </button>
          <button
            className={selectedRole === "HOST" ? styles.activeRole : ""}
            onClick={() => setSelectedRole("HOST")}
          >
            Offer Lift
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <div className={styles.heroCard}>
        <div className={styles.heroText}>
          <h4>Share Commute, Cut Costs</h4>
          <p>Verified colleagues heading to your workplace.</p>
        </div>
        <ShieldCheck className={styles.shieldIcon} size={40} />
      </div>

      {/* Route Selector Input Box */}
      <div className={styles.searchCard}>
        <div className={styles.inputGroup}>
          <MapPin size={18} className={styles.startPin} />
          <input
            type="text"
            placeholder="Starting Point"
            value={bookingDetails.pickup}
            onChange={(e) =>
              setBookingDetails({ ...bookingDetails, pickup: e.target.value })
            }
          />
        </div>
        <div className={styles.divider} />
        <div className={styles.inputGroup}>
          <Navigation size={18} className={styles.destPin} />
          <input
            type="text"
            placeholder="Office Destination"
            value={bookingDetails.destination}
            onChange={(e) =>
              setBookingDetails({
                ...bookingDetails,
                destination: e.target.value,
              })
            }
          />
        </div>

        {/* Mode Selector */}
        <div className={styles.vehicleTypeSelection}>
          <div
            className={`${styles.typeBox} ${bookingDetails.vehicleType === "car" ? styles.activeType : ""}`}
            onClick={() =>
              setBookingDetails({ ...bookingDetails, vehicleType: "car" })
            }
          >
            <Car size={24} />
            <span>Car Pool</span>
          </div>
          <div
            className={`${styles.typeBox} ${bookingDetails.vehicleType === "bike" ? styles.activeType : ""}`}
            onClick={() =>
              setBookingDetails({ ...bookingDetails, vehicleType: "bike" })
            }
          >
            <Bike size={24} />
            <span>Bike Share</span>
          </div>
        </div>

        <button
          className={styles.findBtn}
          onClick={() => setCurrentStep("DRIVERS")}
        >
          Find Shared Rides <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
