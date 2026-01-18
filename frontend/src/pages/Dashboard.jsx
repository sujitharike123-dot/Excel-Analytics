import { motion } from "framer-motion";
import VerifyCard from "../components/VerifyCard";
import "./Dashboard.css";

export default function Dashboard() {
  const role = localStorage.getItem("role");

  return (
     
    <div className="dashboard">

      {/* Sidebar */}
      <motion.div
        className="dashboard-info"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h2>{role === "admin" ? "Admin Panel" : "User Dashboard"}</h2>

          {role === "admin" && (
            <>
              <p>• Upload Certificates</p>
              <p>• Manage Users</p>
            </>
          )}

          {role === "user" && (
            <>
              <p>• Verify Certificate</p>
              <p>• Download Certificate</p>
            </>
          )}
        </div>

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </motion.div>

      {/* Center Verify */}
      <motion.div
        className="dashboard-card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <VerifyCard />
      </motion.div>

    </div>

     
  );
}
