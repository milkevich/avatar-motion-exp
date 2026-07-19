import { motion } from "motion/react"
import { useState } from "react"
import avatar from "./assets/avatar.png"
import badge from "./assets/badge.png"

function App() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <main className="app-shell">
      <motion.div
        className={`profile-card${isExpanded ? " profile-card-expanded" : ""}`}
        onClick={() => setIsExpanded((current) => !current)}
        initial={{
          width: 50,
          height: 50,
          borderRadius: 100,
        }}
        animate={{
          width: isExpanded ? 300 : 65,
          height: isExpanded ? 365 : 65,
          borderRadius: isExpanded ? 35 : 100,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: isExpanded ? 20 : 25,
        }}
      >
        <motion.img
          className="profile-card-avatar"
          src={avatar}
          alt="Julia"
          draggable={false}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 28,
          }}
        />

        <motion.div
          initial={false}
          animate={{
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{
            duration: isExpanded ? 0.4 : 0.18,
            delay: isExpanded ? 0.12 : 0,
          }}
          className="profile-card-blur"
        />

        <motion.div
          initial={false}
          animate={{
            opacity: isExpanded ? 1 : 0.7,
          }}
          transition={{
            duration: isExpanded ? 0.1 : 0.8,
          }}
          className="profile-card-shade"
        />

        <motion.div
          initial={false}
          animate={{
            y: isExpanded ? 0 : 250,
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 325,
            damping: 27.5,
          }}
          className="profile-card-details"
        >
          <h3 className="profile-card-name">
            Julia
            <img className="profile-card-badge" src={badge} alt="" />
          </h3>

          <p className="profile-card-role">Design Engineer</p>
        </motion.div>
      </motion.div>
    </main>
  )
}

export default App
