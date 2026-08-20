import React from "react";
import { Home, Compass, Car, User } from "lucide-react";
import styles from "./BottomNav.module.css";
import { useRide } from "../../context/RideContext";

export const BottomNav = () => {
  const { currentStep, setCurrentStep } = useRide();

  return (
    <div className={styles.bottomNav}>
      <button
        className={`${styles.navItem} ${currentStep === "HOME" ? styles.active : ""}`}
        onClick={() => setCurrentStep("HOME")}
      >
        <Home size={22} />
        <span>Home</span>
      </button>
      <button className={styles.navItem}>
        <Compass size={22} />
        <span>Explore</span>
      </button>
      <button
        className={`${styles.navItem} ${currentStep === "TRACKING" ? styles.active : ""}`}
        onClick={() => setCurrentStep("TRACKING")}
      >
        <Car size={22} />
        <span>Rides</span>
      </button>
      <button className={styles.navItem}>
        <User size={22} />
        <span>Profile</span>
      </button>
    </div>
  );
};
