import React from "react";
import "./App.css";
import { RideProvider, useRide } from "./context/RideContext";
import { HomeScreen } from "./components/home/HomeScreen";
import { DriverList } from "./components/booking/DriverList";
import { ReviewBookingModal } from "./components/booking/ReviewBookingModal";
import { ActiveRideTracking } from "./components/tracking/ActiveRideTracking";
import { BottomNav } from "./components/common/BottomNav";

const MainRenderer = () => {
  const { currentStep } = useRide();

  return (
    <div className="mobile-container">
      <div className="content-area">
        {currentStep === "HOME" && <HomeScreen />}
        {currentStep === "DRIVERS" && <DriverList />}
        {currentStep === "REVIEW" && (
          <>
            <DriverList />
            <ReviewBookingModal />
          </>
        )}
        {currentStep === "TRACKING" && <ActiveRideTracking />}
      </div>
      <BottomNav />
    </div>
  );
};

export default function App() {
  return (
    <RideProvider>
      <MainRenderer />
    </RideProvider>
  );
}
