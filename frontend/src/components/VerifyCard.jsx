import { motion } from "framer-motion";
import "./VerifyCard.css";


export default function VerifyCard() {
  return (
    <motion.div
      className="verify-container"
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <div className="left-panel">
        <h1>Verify Certificate</h1>
        <input placeholder="Unique Code" />
        <button>VERIFY</button>
      </div>

      <div className="right-panel">
        <h2>Hey There!</h2>
        <p>
          Verify the authenticity of the certificate by entering the unique code.
        </p>
        <button className="secondary">SEARCH BY NAME</button>
      </div>
    </motion.div>
  );
}
