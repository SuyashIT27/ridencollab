import React from "react";
import { ArrowLeft, Star, Users, Clock } from "lucide-react";
import styles from "./DriverList.module.css";
import { useRide } from "../../context/RideContext";

const MATCHED_HOSTS = [
  {
    id: 1,
    name: "Sarah Connor",
    rating: 4.9,
    company: "Google Tech Hub",
    carModel: "Honda City (White)",
    timeAway: "8 mins",
    departure: "08:45 AM",
    seatsAvailable: 2,
    fare: 65,
    matchRate: "98% Route Match",
  },
  {
    id: 2,
    name: "Alex Rivera",
    rating: 4.8,
    company: "Microsoft CyberPark",
    carModel: "Hyundai Creta (Blue)",
    timeAway: "12 mins",
    departure: "09:00 AM",
    seatsAvailable: 1,
    fare: 50,
    matchRate: "92% Route Match",
  },
];

export const DriverList = () => {
  const { setCurrentStep, setActiveRide } = useRide();

  const handleSelectRide = (host) => {
    setActiveRide(host);
    setCurrentStep("REVIEW");
  };

  return (
    <div className={styles.container}>
      <div className={styles.navBar}>
        <button
          onClick={() => setCurrentStep("HOME")}
          className={styles.backBtn}
        >
          <ArrowLeft size={20} />
        </button>
        <h3>Available Commuters</h3>
      </div>

      <div className={styles.matchBanner}>
        Showing coworkers & hosts travelling along your route
      </div>

      <div className={styles.list}>
        {MATCHED_HOSTS.map((host) => (
          <div key={host.id} className={styles.driverCard}>
            <div className={styles.cardHeader}>
              <div>
                <span className={styles.matchBadge}>{host.matchRate}</span>
                <h4 className={styles.hostName}>{host.name}</h4>
                <p className={styles.companyName}>{host.company}</p>
              </div>
              <div className={styles.priceContainer}>
                <span className={styles.price}>${host.fare}</span>
                <span className={styles.priceLabel}>fixed split</span>
              </div>
            </div>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <Star size={14} className={styles.starIcon} />
                <span>{host.rating}</span>
              </div>
              <div className={styles.metaItem}>
                <Clock size={14} />
                <span>Leaves {host.departure}</span>
              </div>
              <div className={styles.metaItem}>
                <Users size={14} />
                <span>{host.seatsAvailable} seats left</span>
              </div>
            </div>

            <button
              className={styles.bookBtn}
              onClick={() => handleSelectRide(host)}
            >
              Collaborate & Pool
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
