import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Bike,
  Car,
  Truck,
  AlertTriangle,
  CheckCircle2,
  ThermometerSun,
  Octagon,
  Radio,
  Zap,
  RotateCcw,
  BookText,
  ArrowRight,
  Fuel,
  Home,
} from "lucide-react";
import {
  REGULAR_QS,
  BRAKE_QS,
  TURBO_QS,
  GAS_STATION_TIPS,
  THEORY_QUESTIONS,
  VEHICLES,
} from "./gameData";
// ── Icons ──
const SteeringWheelIcon = ({ size = 90, color = "#facc15" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 22v-7" />
    <path d="M2 12h7" />
    <path d="M22 12h-7" />
    <path d="M19 5l-4.5 4.5" />
    <path d="M5 5l4.5 4.5" />
  </svg>
);

// ── Gamer Wheel ──
const GamerWheel = ({
  size = 240,
  rotation = 0,
  speed = 0,
  maxSpeed = 180,
  heat = 0,
  isActive = false,
}) => {
  const speedPct = Math.min(speed / maxSpeed, 1),
    heatPct = Math.min(heat / 100, 1);
  const arcLen = speedPct * 220;
  const glow = heat > 80 ? "#ef4444" : speed > 100 ? "#facc15" : "#22c55e";
  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotation}deg)`,
        transition: "transform 0.3s cubic-bezier(0.25,0.46,0.45,0.94)",
        filter: `drop-shadow(0 0 ${isActive ? 30 : 12}px ${glow}${
          isActive ? "cc" : "44"
        })`,
      }}
    >
      <svg viewBox="0 0 300 300" width={size} height={size}>
        <defs>
          <radialGradient id="wc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="100%" stopColor="#0a0a15" />
          </radialGradient>
          <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2a2a3e" />
            <stop offset="30%" stopColor="#1a1a2e" />
            <stop offset="70%" stopColor="#2a2a3e" />
            <stop offset="100%" stopColor="#1a1a2e" />
          </linearGradient>
          <linearGradient id="sa" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
          <filter id="gl">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="is">
            <feOffset dx="0" dy="2" />
            <feGaussianBlur stdDeviation="3" />
            <feComposite
              in2="SourceAlpha"
              operator="arithmetic"
              k2="-1"
              k3="1"
            />
            <feFlood floodColor="#000" floodOpacity="0.6" />
            <feComposite in2="SourceAlpha" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx="150"
          cy="150"
          r="140"
          fill="none"
          stroke="url(#rg)"
          strokeWidth="22"
        />
        <circle
          cx="150"
          cy="150"
          r="151"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
        />
        <circle
          cx="150"
          cy="150"
          r="129"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <circle
          cx="150"
          cy="150"
          r="140"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="6"
          strokeDasharray="220 360"
          strokeDashoffset="-70"
          strokeLinecap="round"
        />
        <circle
          cx="150"
          cy="150"
          r="140"
          fill="none"
          stroke="url(#sa)"
          strokeWidth="6"
          strokeDasharray={`${arcLen} 580`}
          strokeDashoffset="-70"
          strokeLinecap="round"
          filter="url(#gl)"
          opacity={isActive ? 1 : 0.5}
        />
        {[...Array(12)].map((_, i) => {
          const a = ((i * 30 - 90) * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={150 + 118 * Math.cos(a)}
              y1={150 + 118 * Math.sin(a)}
              x2={150 + 126 * Math.cos(a)}
              y2={150 + 126 * Math.sin(a)}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="2"
            />
          );
        })}
        {[-40, 0, 40].map((a, i) => (
          <line
            key={i}
            x1="150"
            y1="150"
            x2={150 + 115 * Math.cos(((a - 90) * Math.PI) / 180)}
            y2={150 + 115 * Math.sin(((a - 90) * Math.PI) / 180)}
            stroke="#1e1e30"
            strokeWidth="14"
            strokeLinecap="round"
          />
        ))}
        <line
          x1="150"
          y1="150"
          x2="150"
          y2="265"
          stroke="#1e1e30"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <circle cx="150" cy="150" r="52" fill="url(#wc)" filter="url(#is)" />
        <circle
          cx="150"
          cy="150"
          r="52"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.5"
        />
        <circle
          cx="150"
          cy="150"
          r="48"
          fill="none"
          stroke={
            heat > 80
              ? "#ef4444"
              : heat > 50
              ? "#f97316"
              : "rgba(59,130,246,0.3)"
          }
          strokeWidth="2.5"
          strokeDasharray={`${heatPct * 301} 301`}
          strokeLinecap="round"
          opacity={0.7 + heatPct * 0.3}
          transform="rotate(-90 150 150)"
        />
        <text
          x="150"
          y="140"
          textAnchor="middle"
          fill="#fff"
          fontSize="38"
          fontWeight="900"
          fontFamily="'Orbitron',monospace"
          letterSpacing="-1"
        >
          {Math.round(speed)}
        </text>
        <text
          x="150"
          y="164"
          textAnchor="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize="11"
          fontWeight="600"
          fontFamily="'Orbitron',monospace"
          letterSpacing="3"
        >
          KM/H
        </text>
        <circle
          cx="150"
          cy="150"
          r="140"
          fill="none"
          stroke={glow}
          strokeWidth="2"
          strokeDasharray="8 82"
          opacity={isActive ? 0.6 : 0.2}
        />
      </svg>
    </div>
  );
};

// ── Digital Dashboard ──
const DigitalDash = ({ speed, heat, km, combo }) => {
  const sc = speed > 120 ? "#ef4444" : speed > 80 ? "#facc15" : "#22c55e";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
        background: "linear-gradient(180deg,#0a0a12,#111122)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "0 12px",
        gap: 8,
        fontFamily: "'Orbitron','Courier New',monospace",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: 70,
        }}
      >
        <div
          style={{
            fontSize: 8,
            color: "#facc15",
            letterSpacing: 2,
            fontWeight: 700,
          }}
        >
          ODO
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 900,
            color: "#facc15",
            textShadow: "0 0 10px rgba(250,204,21,0.5)",
          }}
        >
          {Math.floor(km)}
        </div>
        <div
          style={{
            fontSize: 7,
            color: "rgba(250,204,21,0.5)",
            letterSpacing: 1,
          }}
        >
          ק"מ
        </div>
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            lineHeight: 1,
            color: sc,
            textShadow: `0 0 20px ${sc}88, 0 0 40px ${sc}44`,
            letterSpacing: -2,
          }}
        >
          {Math.round(speed)}
        </div>
        <div
          style={{
            fontSize: 8,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: 3,
            marginTop: 2,
          }}
        >
          KM/H
        </div>
        <div
          style={{
            width: "80%",
            height: 3,
            background: "rgba(255,255,255,0.06)",
            borderRadius: 4,
            marginTop: 4,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: 4,
              width: `${Math.min((speed / 180) * 100, 100)}%`,
              background: "linear-gradient(90deg,#22c55e,#facc15,#ef4444)",
              boxShadow: `0 0 8px ${sc}66`,
              transition: "width 0.15s",
            }}
          />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: 70,
          gap: 4,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div
            style={{
              width: 6,
              height: 24,
              background: "rgba(255,255,255,0.06)",
              borderRadius: 3,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column-reverse",
            }}
          >
            <div
              style={{
                width: "100%",
                borderRadius: 3,
                height: `${heat}%`,
                background:
                  heat > 80 ? "#ef4444" : heat > 50 ? "#f97316" : "#3b82f6",
                transition: "height 0.15s",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 8,
              color: heat > 80 ? "#ef4444" : "#64748b",
              letterSpacing: 1,
            }}
          >
            TEMP
          </div>
        </div>
        {combo >= 3 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              background: "rgba(250,204,21,0.15)",
              padding: "2px 8px",
              borderRadius: 8,
              border: "1px solid rgba(250,204,21,0.3)",
            }}
          >
            <Zap size={10} color="#facc15" />
            <span style={{ fontSize: 11, fontWeight: 900, color: "#facc15" }}>
              {combo}x
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// ══════════════════════════════════════

// ── Utilities ──
const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

const buildQueue = () => {
  const regs = shuffle(REGULAR_QS),
    brks = shuffle(BRAKE_QS),
    turbs = shuffle(TURBO_QS);
  const q = [];
  let ri = 0,
    bi = 0,
    ti = 0,
    count = 0;
  while (ri < regs.length || bi < brks.length) {
    const batch = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < batch && ri < regs.length; i++) {
      q.push(regs[ri++]);
      count++;
    }
    if (bi < brks.length) {
      q.push(brks[bi++]);
      count++;
    }
    if (count >= 10 && ti < turbs.length) {
      q.push(turbs[ti++]);
      count = 0;
    }
  }
  if (ti < turbs.length) q.push(turbs[ti]);
  return q.length ? q : REGULAR_QS.slice(0, 3);
};

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;800;900&family=Frank+Ruhl+Libre:wght@400;700;900&family=Orbitron:wght@400;500;700;800;900&display=swap');
@keyframes fadeInUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes wrongShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes toastIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes brachahReveal{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)}}
@keyframes lamdeiniPop{0%{opacity:0;transform:scale(0.5)}60%{transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}
@keyframes penaltyIn{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes brakeGlow{0%,100%{box-shadow:0 0 12px rgba(239,68,68,0.4)}50%{box-shadow:0 0 30px rgba(239,68,68,0.9)}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}body{margin:0;padding:0;background:#020617;color:#fff}
`;

const GAS_INTERVAL = 12;

// ══════════════════════════════════════
//  APP
// ══════════════════════════════════════
export default function App() {
  const [phase, setPhase] = useState("idle");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [km, setKm] = useState(0);
  const [combo, setCombo] = useState(0);
  const [consecutiveErrors, setConsecutiveErrors] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLES[0]);
  const [roadOffset, setRoadOffset] = useState(0);
  const [displaySpeed, setDisplaySpeed] = useState(0);
  const [displayHeat, setDisplayHeat] = useState(0);
  const [carLane, setCarLane] = useState(0);
  const [steeringAngle, setSteeringAngle] = useState(0);
  const [isAccelerating, setIsAccelerating] = useState(false);
  const [isBraking, setIsBraking] = useState(false);
  const [turboStep, setTurboStep] = useState(0);
  const [shuffledChoices, setShuffledChoices] = useState([]);
  const [shuffledCorrectIdx, setShuffledCorrectIdx] = useState(0);
  const [typingInput, setTypingInput] = useState("");
  const [currentTip, setCurrentTip] = useState(GAS_STATION_TIPS[0]);
  const [showHint, setShowHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [hasPassedTheory, setHasPassedTheory] = useState(false);
  const [theoryIndex, setTheoryIndex] = useState(0);
  const [theoryError, setTheoryError] = useState(false);
  const [brachahWarning, setBrachahWarning] = useState(false);
  const [penaltyStep, setPenaltyStep] = useState("typing"); // 'typing' | 'question'
  const [penaltyTyping, setPenaltyTyping] = useState("");
  const [penaltyQ, setPenaltyQ] = useState(null);
  const [penaltyQError, setPenaltyQError] = useState(false);

  const speedRef = useRef(0),
    heatRef = useRef(0);
  const isAccRef = useRef(false),
    isBrkRef = useRef(false);
  const activeIdx = useRef(-1),
    activeKeyRef = useRef(null);
  const overheatedRef = useRef(false),
    evalLockRef = useRef(false);
  const graceUntilRef = useRef(0);
  const brakeHoldStartRef = useRef(null);
  const brachahWarningRef = useRef(null);
  const shuffledCorrectIdxRef = useRef(0);
  const turboStepRef = useRef(0);
  const questionCountRef = useRef(0);
  const fromGasStationRef = useRef(false);
  const stateRef = useRef({});
  const timersRef = useRef([]);
  const addT = (id) => {
    timersRef.current.push(id);
    return id;
  };
  const clearT = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    stateRef.current = {
      phase,
      questions,
      currentIndex,
      km,
      combo,
      consecutiveErrors,
      feedback,
      selectedVehicle,
      hintUsed,
      showHint,
      turboStep,
    };
  });
  useEffect(() => () => clearT(), []);

  // Shuffle choices whenever question or turboStep changes
  useEffect(() => {
    if (!curQ) return;
    const raw =
      curQ.type === "turbo" && curQ.steps
        ? curQ.steps[Math.max(0, Math.min(turboStep, curQ.steps.length - 1))]
        : curQ;
    if (raw && raw.choices)
      applyShuffledChoices(raw.choices, raw.correctIndex ?? 0);
  }, [currentIndex, turboStep, phase]);

  const curQ = questions[currentIndex] || REGULAR_QS[0];

  // FIX: Safe getters that always return valid arrays even for turbo with any step value
  const getChoices = () => {
    if (curQ.type === "turbo" && curQ.steps) {
      const step = Math.max(
        0,
        Math.min(turboStepRef.current, curQ.steps.length - 1)
      );
      return curQ.steps[step].choices;
    }
    return curQ.choices || ["—", "—", "—"];
  };
  const getCorrectIdx = () => {
    if (curQ.type === "turbo" && curQ.steps) {
      const step = Math.max(
        0,
        Math.min(turboStepRef.current, curQ.steps.length - 1)
      );
      return curQ.steps[step].correctIndex;
    }
    return curQ.correctIndex;
  };

  // Shuffle choices for display, keeping track of correct index
  const applyShuffledChoices = (rawChoices, rawCorrectIdx) => {
    const indexed = rawChoices.map((c, i) => ({ c, i }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const newCorrect = indexed.findIndex((x) => x.i === rawCorrectIdx);
    shuffledCorrectIdxRef.current = newCorrect;
    setShuffledChoices(indexed.map((x) => x.c));
    setShuffledCorrectIdx(newCorrect);
  };

  // ── Game Flow ──
  const handleStart = () => {
    if (!hasPassedTheory) {
      setPhase("theory");
      setTheoryIndex(0);
      setTheoryError(false);
    } else startGame();
  };

  const goToGarage = () => {
    clearT();
    evalLockRef.current = false;
    overheatedRef.current = false;
    isAccRef.current = false;
    isBrkRef.current = false;
    setIsAccelerating(false);
    setIsBraking(false);
    setFeedback(null);
    setExplanation(null);
    speedRef.current = 0;
    heatRef.current = 0;
    setPhase("garage");
  };

  const startGame = () => {
    clearT();
    evalLockRef.current = false;
    overheatedRef.current = false;
    activeIdx.current = -1;
    activeKeyRef.current = null;
    turboStepRef.current = 0;
    fromGasStationRef.current = false;
    const newQ = buildQueue();
    setQuestions(newQ);
    setCurrentIndex(0);
    setCombo(0);
    setConsecutiveErrors(0);
    setFeedback(null);
    setExplanation(null);
    setShowHint(false);
    setHintUsed(false);
    // FIX: Init turbo step synchronously based on actual new queue
    if (newQ[0] && newQ[0].type === "turbo") {
      turboStepRef.current = 0;
      setTurboStep(0);
    } else {
      turboStepRef.current = 0;
      setTurboStep(0);
    }
    setPhase("driving");
    questionCountRef.current = 0;
    speedRef.current = stateRef.current.selectedVehicle?.speedLimit || 40;
    heatRef.current = 0;
    graceUntilRef.current = performance.now() + 2000;
  };

  const advanceToQuestion = (nextIdx, qs) => {
    // FIX: Centralized question advancement — handles turbo init, resets state cleanly
    setFeedback(null);
    setExplanation(null);
    heatRef.current = 0;
    setShowHint(false);
    setHintUsed(false);
    evalLockRef.current = false;
    activeIdx.current = -1;
    activeKeyRef.current = null;
    setCurrentIndex(nextIdx);
    const nextQ = qs[nextIdx];
    if (nextQ && nextQ.type === "turbo") {
      turboStepRef.current = 0;
      setTurboStep(0);
    } else {
      turboStepRef.current = 0;
      setTurboStep(0);
    }
    setPhase("driving");
    graceUntilRef.current = performance.now() + 2000;
  };

  const nextQuestion = () => {
    // FIX: Don't count if coming from gas station (already counted)
    if (!fromGasStationRef.current) {
      questionCountRef.current++;
    }
    fromGasStationRef.current = false;

    if (questionCountRef.current >= GAS_INTERVAL) {
      questionCountRef.current = 0;
      triggerGasStation();
      return;
    }

    const s = stateRef.current;
    const qs = s.questions || [];
    const nextIdx = (s.currentIndex || 0) + 1;

    if (nextIdx < qs.length) {
      advanceToQuestion(nextIdx, qs);
    } else {
      // Queue exhausted — rebuild and restart
      startGame();
    }
  };

  // ── Answer Evaluation ──
  const evaluateAnswer = (idx) => {
    if (evalLockRef.current) return;
    evalLockRef.current = true;
    setCarLane(0);
    setSteeringAngle(0);
    setShowHint(false);
    const s = stateRef.current;
    const q = s.questions?.[s.currentIndex];
    if (!q) {
      evalLockRef.current = false;
      return;
    }

    if (q.type === "brake") {
      // Pressed a bracha on a no-bracha question → WRONG
      setFeedback("wrong");
      setCombo(0);
      speedRef.current = Math.max(5, speedRef.current - 30);
      setExplanation(q.explanation);
      const errs = s.consecutiveErrors + 1;
      setConsecutiveErrors(errs);
      if (errs >= 3) addT(setTimeout(() => setPhase("stalled"), 1200));
      else
        addT(
          setTimeout(() => {
            setExplanation(null);
            nextQuestion();
          }, 2500)
        );
      addT(
        setTimeout(() => {
          evalLockRef.current = false;
          activeIdx.current = -1;
          activeKeyRef.current = null;
        }, 600)
      );
      return;
    }

    const correctI = shuffledCorrectIdxRef.current;

    if (idx === correctI) {
      setConsecutiveErrors(0);
      if (q.type === "turbo") {
        const ns = turboStepRef.current + 1;
        if (ns < q.steps.length) {
          turboStepRef.current = ns;
          setTurboStep(ns);
          setFeedback("turbo_step");
          speedRef.current = Math.min(speedRef.current + 25, 180);
          graceUntilRef.current = performance.now() + 1500;
          addT(
            setTimeout(() => {
              setFeedback(null);
              evalLockRef.current = false;
              activeIdx.current = -1;
              activeKeyRef.current = null;
            }, 500)
          );
          return;
        }
        // Turbo complete!
        setFeedback("correct");
        setCombo((c) => c + 3);
        speedRef.current = Math.min(speedRef.current + 40, 180);
        setExplanation(q.explanation);
        graceUntilRef.current = performance.now() + 3000;
        addT(
          setTimeout(() => {
            setExplanation(null);
            nextQuestion();
          }, 2000)
        );
      } else {
        setFeedback("correct");
        setCombo((c) => c + 1);
        speedRef.current = Math.min(speedRef.current + 20, 180);
        graceUntilRef.current = performance.now() + 2500;
        addT(setTimeout(nextQuestion, 900));
      }
    } else {
      setFeedback("wrong");
      setCombo(0);
      speedRef.current = Math.max(5, speedRef.current - 30);
      const errs = s.consecutiveErrors + 1;
      setConsecutiveErrors(errs);
      if (errs >= 3) addT(setTimeout(() => setPhase("stalled"), 700));
      else addT(setTimeout(nextQuestion, 900));
    }
    addT(
      setTimeout(() => {
        evalLockRef.current = false;
        activeIdx.current = -1;
        activeKeyRef.current = null;
      }, 600)
    );
  };

  // ── Brake Answer (for brake-type questions) ──
  const evaluateBrake = () => {
    if (evalLockRef.current) return;
    evalLockRef.current = true;
    brakeHoldStartRef.current = null;
    const q = stateRef.current.questions?.[stateRef.current.currentIndex];
    if (!q || q.type !== "brake") {
      evalLockRef.current = false;
      return;
    }
    setFeedback("brake_correct");
    setCombo((c) => c + 1);
    setConsecutiveErrors(0);
    setExplanation(q.explanation);
    setKm((p) => p + 10);
    speedRef.current = 0; // speed drops to 0 on correct brake
    graceUntilRef.current = performance.now() + 5000; // hold at 0 until next question
    addT(
      setTimeout(() => {
        setExplanation(null);
        nextQuestion();
      }, 2500)
    );
    addT(
      setTimeout(() => {
        evalLockRef.current = false;
        activeIdx.current = -1;
      }, 600)
    );
  };

  // ── למדני חוקך — caught in time! ──
  const triggerLamdeini = () => {
    if (evalLockRef.current) return;
    evalLockRef.current = true;
    setCarLane(0);
    setSteeringAngle(0);
    setFeedback("lamdeini");
    speedRef.current = Math.max(0, speedRef.current - 10);
    graceUntilRef.current = performance.now() + 2000;
    addT(
      setTimeout(() => {
        setFeedback(null);
        nextQuestion();
      }, 1800)
    );
    addT(
      setTimeout(() => {
        evalLockRef.current = false;
        activeIdx.current = -1;
        activeKeyRef.current = null;
      }, 600)
    );
  };

  // ── ברכה לבטלה — penalty triggered ──
  const triggerBrachaLevatala = () => {
    if (evalLockRef.current) return;
    evalLockRef.current = true;
    setCarLane(0);
    setSteeringAngle(0);
    setBrachahWarning(false);
    const s = stateRef.current;
    const q = s.questions?.[s.currentIndex];
    setFeedback("bracha_levatala");
    speedRef.current = Math.max(0, speedRef.current - 30);
    setCombo(0);
    const errs = s.consecutiveErrors + 1;
    setConsecutiveErrors(errs);
    setPenaltyQ(q?.penaltyQuestion || null);
    setPenaltyTyping("");
    setPenaltyStep("typing");
    setPenaltyQError(false);
    addT(
      setTimeout(() => {
        setFeedback(null);
        if (errs >= 3) setPhase("stalled");
        else setPhase("bracha_penalty");
      }, 900)
    );
  };

  const triggerOverheat = () => {
    if (overheatedRef.current) return;
    overheatedRef.current = true;
    isAccRef.current = false;
    setIsAccelerating(false);
    setFeedback("overheat");
    speedRef.current = 10;
    const idx = activeIdx.current;
    addT(
      setTimeout(() => {
        evaluateAnswer(idx);
        overheatedRef.current = false;
      }, 1500)
    );
  };

  const startAccel = (idx, key = null) => {
    const s = stateRef.current;
    if (s.phase !== "driving" || s.feedback !== null || evalLockRef.current)
      return;

    const q = s.questions?.[s.currentIndex];
    if (q && q.type === "brake") {
      // Show "ברוך אתה ה'..." — start 400ms window
      activeIdx.current = idx;
      activeKeyRef.current = key;
      setBrachahWarning(true);
      const timerId = setTimeout(() => {
        brachahWarningRef.current = null;
        triggerBrachaLevatala();
      }, 400);
      timersRef.current.push(timerId);
      brachahWarningRef.current = { timerId };
      return;
    }

    activeIdx.current = idx;
    activeKeyRef.current = key;
    isAccRef.current = true;
    setIsAccelerating(true);
    setCarLane(idx === 0 ? 1 : idx === 2 ? -1 : 0);
    setSteeringAngle(idx === 0 ? 40 : idx === 2 ? -40 : 0);
  };

  const stopAndEval = () => {
    if (brachahWarningRef.current) return; // waiting: brake window still open
    if (!isAccRef.current) return;
    isAccRef.current = false;
    setIsAccelerating(false);
    evaluateAnswer(activeIdx.current);
  };

  const startBrake = () => {
    // If brachah warning is active → "למדני חוקך"!
    if (brachahWarningRef.current) {
      clearTimeout(brachahWarningRef.current.timerId);
      brachahWarningRef.current = null;
      setBrachahWarning(false);
      triggerLamdeini();
      return;
    }
    isBrkRef.current = true;
    setIsBraking(true);
  };

  const stopBrake = () => {
    if (!isBrkRef.current) return;
    isBrkRef.current = false;
    setIsBraking(false);
    brakeHoldStartRef.current = null;
    // Click = evaluate immediately on pointer-up
    const s = stateRef.current;
    const q = s.questions?.[s.currentIndex];
    if (
      q &&
      q.type === "brake" &&
      s.phase === "driving" &&
      !s.feedback &&
      !evalLockRef.current
    ) {
      evaluateBrake();
    }
  };

  const useHint = () => {
    const s = stateRef.current;
    if (
      s.hintUsed ||
      s.showHint ||
      s.km < 5 ||
      s.phase !== "driving" ||
      s.feedback
    )
      return;
    setShowHint(true);
    setHintUsed(true);
    setKm((p) => Math.max(0, p - 5));
    addT(setTimeout(() => setShowHint(false), 4000));
  };

  const triggerGasStation = () => {
    setPhase("gas_station");
    speedRef.current = 0;
    setCurrentTip(
      GAS_STATION_TIPS[Math.floor(Math.random() * GAS_STATION_TIPS.length)]
    );
    setTypingInput("");
    setFeedback(null);
    setExplanation(null);
  };

  const handleGasTyping = (e) => {
    const v = e.target.value;
    setTypingInput(v);
    if (v === currentTip.word) {
      setFeedback("correct");
      fromGasStationRef.current = true; // FIX: prevent double-count
      addT(
        setTimeout(() => {
          speedRef.current = stateRef.current.selectedVehicle?.speedLimit || 40;
          setFeedback(null);
          nextQuestion();
        }, 1000)
      );
    }
  };

  // ── Engine Loop ──
  useEffect(() => {
    let raf,
      last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const s = stateRef.current;
      if (s.phase === "driving" || s.phase === "gas_station") {
        if (isBrkRef.current) {
          speedRef.current = Math.max(0, speedRef.current - dt * 200);
          heatRef.current = Math.max(0, heatRef.current - dt * 120);
        } else if (
          isAccRef.current &&
          !overheatedRef.current &&
          s.phase === "driving"
        ) {
          heatRef.current = Math.min(100, heatRef.current + dt * 18);
          speedRef.current = Math.min(180, speedRef.current + dt * 28);
          if (heatRef.current >= 100) triggerOverheat();
        } else {
          heatRef.current = Math.max(0, heatRef.current - dt * 35);
          if (now < graceUntilRef.current) {
            // Grace period — speed holds steady
          } else {
            // Gentle decay to 0
            speedRef.current = Math.max(0, speedRef.current - dt * 6);
          }
        }
        if (speedRef.current > 0) {
          setRoadOffset((p) => (p + speedRef.current * dt * 5) % 1200);
          setKm((p) => +(p + (speedRef.current * dt) / 200).toFixed(2));
        }
        setDisplaySpeed(Math.round(speedRef.current));
        setDisplayHeat(Math.round(heatRef.current));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ── Keys ──
  useEffect(() => {
    const map = { ArrowRight: 0, ArrowUp: 1, ArrowLeft: 2 };
    const kd = (e) => {
      if (e.repeat) return;
      const s = stateRef.current;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        startBrake();
        return;
      }
      if (
        (e.key === "r" || e.key === "R" || e.key === "ר") &&
        s.phase === "driving"
      ) {
        useHint();
        return;
      }
      if (s.phase !== "driving" || s.feedback !== null) return;
      const i = map[e.key];
      if (i !== undefined) {
        e.preventDefault();
        startAccel(i, e.key);
      }
    };
    const ku = (e) => {
      if (e.key === "ArrowDown") {
        stopBrake();
        return;
      }
      if (stateRef.current.phase === "driving" && activeIdx.current !== -1) {
        if (activeKeyRef.current && e.key !== activeKeyRef.current) return;
        stopAndEval();
      }
    };
    window.addEventListener("keydown", kd, { passive: false });
    window.addEventListener("keyup", ku, { passive: false });
    return () => {
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
    };
  }, []);

  const F = "'Rubik',sans-serif",
    FS = "'Frank Ruhl Libre','Rubik',serif";
  const choices = shuffledChoices.length ? shuffledChoices : getChoices();
  const correctI = shuffledChoices.length
    ? shuffledCorrectIdx
    : getCorrectIdx();

  return (
    <>
      <style>{STYLES}</style>

      {/* ═══ IDLE ═══ */}
      {phase === "idle" && (
        <div
          dir="rtl"
          style={{
            fontFamily: F,
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background:
              "radial-gradient(ellipse at 50% 30%,#1e3a8a 0%,#020617 70%)",
            padding: 20,
            textAlign: "center",
          }}
        >
          <div style={{ animation: "float 3s ease-in-out infinite" }}>
            <SteeringWheelIcon size={96} color="#facc15" />
          </div>
          <h1
            style={{
              fontSize: 52,
              fontWeight: 900,
              margin: "12px 0 4px",
              fontFamily: FS,
            }}
          >
            ברכות<span style={{ color: "#facc15" }}> על גלגלים</span>
          </h1>
          <p
            style={{
              color: "#93c5fd",
              fontSize: 16,
              marginBottom: 36,
              fontWeight: 500,
            }}
          >
            לאחוז בהגה, לזהות את הברכה — ולדעת מתי לבלום!
          </p>
          <button
            onClick={() => setPhase("garage")}
            style={{
              background: "linear-gradient(135deg,#facc15,#f59e0b)",
              color: "#1e293b",
              border: "none",
              padding: "16px 44px",
              borderRadius: 50,
              fontSize: 21,
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 4px 20px rgba(250,204,21,0.4)",
              fontFamily: F,
            }}
          >
            <Play fill="currentColor" size={22} /> כנס למוסך
          </button>
        </div>
      )}

      {/* ═══ GARAGE ═══ */}
      {phase === "garage" && (
        <div
          dir="rtl"
          style={{
            fontFamily: F,
            minHeight: "100vh",
            background: "#0f172a",
            padding: 20,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 20,
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: "#facc15",
                  fontFamily: FS,
                  margin: "0 0 10px 0",
                }}
              >
                המוסך
              </h2>
              <button
                onClick={() => setPhase("manual")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#1e293b",
                  color: "#94a3b8",
                  border: "1px solid #334155",
                  borderRadius: 12,
                  padding: "6px 12px",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                <BookText size={16} /> ספר רכב
              </button>
            </div>
            <div
              style={{
                background: "#1e293b",
                padding: "6px 16px",
                borderRadius: 14,
                border: "1px solid #334155",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 10, color: "#facc15", fontWeight: 700 }}>
                ק"מ
              </div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  fontFamily: "monospace",
                }}
              >
                {Math.floor(km)}
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginBottom: 20,
              flex: 1,
            }}
          >
            {VEHICLES.map((v) => {
              const locked = km < v.minKm,
                sel = selectedVehicle.id === v.id;
              const VI = v.icon;
              return (
                <button
                  key={v.id}
                  disabled={locked}
                  onClick={() => !locked && setSelectedVehicle(v)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: 14,
                    borderRadius: 14,
                    border: `2px solid ${
                      locked ? "#1e293b" : sel ? "#facc15" : "#334155"
                    }`,
                    background: sel ? "#1e293b" : "#0f172a",
                    opacity: locked ? 0.4 : 1,
                    cursor: locked ? "not-allowed" : "pointer",
                    color: "#fff",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 14 }}
                  >
                    <div
                      style={{
                        padding: 10,
                        borderRadius: 10,
                        background: "#0f172a",
                        color: v.color,
                      }}
                    >
                      <VI size={22} />
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        {v.name}
                      </div>
                      <div style={{ fontSize: 11, color: "#94a3b8" }}>
                        {v.desc}
                      </div>
                    </div>
                  </div>
                  {locked && (
                    <span
                      style={{
                        fontSize: 11,
                        color: "#ef4444",
                        fontWeight: 700,
                      }}
                    >
                      דרוש {v.minKm}
                    </span>
                  )}
                  {sel && !locked && <CheckCircle2 size={18} color="#facc15" />}
                </button>
              );
            })}
          </div>
          <button
            onClick={handleStart}
            style={{
              background: "linear-gradient(135deg,#16a34a,#15803d)",
              color: "#fff",
              border: "none",
              padding: "14px 0",
              borderRadius: 50,
              fontSize: 20,
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              width: "100%",
              fontFamily: F,
            }}
          >
            <Play fill="currentColor" size={22} />{" "}
            {hasPassedTheory ? "צא לכביש!" : "התחל מבחן תיאוריה"}
          </button>
        </div>
      )}

      {/* ═══ THEORY ═══ */}
      {phase === "theory" && (
        <div
          dir="rtl"
          style={{
            fontFamily: F,
            minHeight: "100vh",
            background: "#020617",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 20,
              padding: 24,
              width: "100%",
              maxWidth: 400,
              border: `2px solid ${theoryError ? "#ef4444" : "#3b82f6"}`,
              animation: theoryError ? "wrongShake 0.4s" : "fadeInUp 0.4s",
            }}
          >
            <h2 style={{ fontSize: 24, color: "#60a5fa", margin: "0 0 8px" }}>
              מבחן תיאוריה
            </h2>
            <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 24 }}>
              שאלה {theoryIndex + 1} מתוך {THEORY_QUESTIONS.length}
            </p>
            <h3
              style={{
                fontSize: 18,
                fontWeight: 700,
                lineHeight: 1.4,
                marginBottom: 20,
              }}
            >
              {THEORY_QUESTIONS[theoryIndex].q}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {THEORY_QUESTIONS[theoryIndex].choices.map((c, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (i === THEORY_QUESTIONS[theoryIndex].correct) {
                      setTheoryError(false);
                      if (theoryIndex + 1 < THEORY_QUESTIONS.length)
                        setTheoryIndex((p) => p + 1);
                      else {
                        setHasPassedTheory(true);
                        startGame();
                      }
                    } else {
                      setTheoryError(true);
                      setTimeout(() => setTheoryError(false), 800);
                    }
                  }}
                  style={{
                    background: "#0f172a",
                    border: "1px solid #334155",
                    color: "#fff",
                    padding: 14,
                    borderRadius: 12,
                    fontSize: 15,
                    cursor: "pointer",
                    textAlign: "right",
                    fontFamily: F,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            {theoryError && (
              <div
                style={{
                  color: "#ef4444",
                  fontSize: 14,
                  fontWeight: 700,
                  marginTop: 16,
                }}
              >
                טעות! נסה שוב.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ═══ MANUAL ═══ */}
      {phase === "manual" && (
        <div
          dir="rtl"
          style={{
            fontFamily: F,
            minHeight: "100vh",
            background: "#0f172a",
            padding: 24,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h2
            style={{
              fontSize: 28,
              color: "#facc15",
              margin: "0 0 20px 0",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <BookText /> ספר רכב
          </h2>
          <div
            style={{
              background: "#1e293b",
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              borderRight: "4px solid #3b82f6",
            }}
          >
            <h3 style={{ fontSize: 18, color: "#60a5fa", margin: "0 0 8px" }}>
              1. האצה (בחירת ברכה)
            </h3>
            <p
              style={{
                margin: 0,
                color: "#cbd5e1",
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              לוחצים <b>ומחזיקים</b> את הברכה הנכונה. ככל שמחזיקים, הרכב מאיץ.
              שחרור = תשובה סופית.
            </p>
          </div>
          <div
            style={{
              background: "#1e293b",
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              borderRight: "4px solid #ef4444",
            }}
          >
            <h3 style={{ fontSize: 18, color: "#f87171", margin: "0 0 8px" }}>
              2. בלם = לא מברכים!
            </h3>
            <p
              style={{
                margin: 0,
                color: "#cbd5e1",
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              לפעמים מופיע אירוע שלא מברכים עליו כלל. אז <b>לוחצים על הבלם</b>{" "}
              במקום לבחור ברכה!
            </p>
          </div>
          <div
            style={{
              background: "#1e293b",
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              borderRight: "4px solid #facc15",
            }}
          >
            <h3 style={{ fontSize: 18, color: "#fde047", margin: "0 0 8px" }}>
              3. מד חום
            </h3>
            <p
              style={{
                margin: 0,
                color: "#cbd5e1",
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              אם המד יגיע ל-100% — <b>המנוע ירתח!</b> שחררו בזמן.
            </p>
          </div>
          <div
            style={{
              background: "#1e293b",
              borderRadius: 16,
              padding: 20,
              marginBottom: 24,
              borderRight: "4px solid #a855f7",
            }}
          >
            <h3 style={{ fontSize: 18, color: "#c084fc", margin: "0 0 8px" }}>
              4. טורבו — כמה ברכות!
            </h3>
            <p
              style={{
                margin: 0,
                color: "#cbd5e1",
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              באירועים מיוחדים (כמו חנוכה) יש <b>כמה ברכות ברצף</b>. כל תשובה
              נכונה מאיצה עוד!
            </p>
          </div>
          <button
            onClick={() => setPhase("garage")}
            style={{
              background: "#334155",
              color: "#fff",
              border: "none",
              padding: "14px",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              marginTop: "auto",
            }}
          >
            <ArrowRight size={18} /> חזור למוסך
          </button>
        </div>
      )}

      {/* ═══ BRACHA PENALTY ═══ */}
      {phase === "bracha_penalty" && (
        <div
          dir="rtl"
          style={{
            fontFamily: F,
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background:
              "radial-gradient(ellipse at 50% 30%,#450a0a 0%,#020617 70%)",
            padding: 24,
            textAlign: "center",
            animation: "penaltyIn 0.4s",
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 8 }}>🚨</div>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#ef4444",
              fontFamily: FS,
              margin: "0 0 6px",
            }}
          >
            ברכה לבטלה!
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 20 }}>
            כתוב את הנוסח כדי להמשיך
          </p>

          {penaltyStep === "typing" ? (
            <div
              style={{
                background: "#1e293b",
                padding: 24,
                borderRadius: 20,
                border: "2px solid #ef4444",
                width: "100%",
                maxWidth: 380,
                animation: "fadeInUp 0.3s",
              }}
            >
              <p
                style={{
                  color: "#fca5a5",
                  fontSize: 13,
                  margin: "0 0 8px",
                  fontWeight: 600,
                }}
              >
                כתוב:
              </p>
              <p
                style={{
                  color: "#fde047",
                  fontSize: 16,
                  fontWeight: 800,
                  margin: "0 0 14px",
                  fontFamily: FS,
                  lineHeight: 1.5,
                }}
              >
                ברוך שם כבוד מלכותו לעולם ועד
              </p>
              <input
                autoFocus
                value={penaltyTyping}
                dir="rtl"
                onChange={(e) => {
                  setPenaltyTyping(e.target.value);
                  if (e.target.value === "ברוך שם כבוד מלכותו לעולם ועד") {
                    if (penaltyQ) {
                      setPenaltyStep("question");
                      setPenaltyQError(false);
                    } else {
                      evalLockRef.current = false;
                      nextQuestion();
                    }
                  }
                }}
                style={{
                  background: "#000",
                  border: "2px solid #ef4444",
                  textAlign: "center",
                  fontSize: 18,
                  color: "#fff",
                  padding: 10,
                  borderRadius: 14,
                  width: "100%",
                }}
                placeholder="ברוך שם..."
              />
              <p style={{ color: "#475569", fontSize: 11, marginTop: 8 }}>
                {penaltyTyping.length} / 34
              </p>
            </div>
          ) : (
            <div
              style={{
                background: "#1e293b",
                padding: 24,
                borderRadius: 20,
                border: "2px solid #facc15",
                width: "100%",
                maxWidth: 380,
                animation: "fadeInUp 0.3s",
              }}
            >
              <p
                style={{
                  color: "#fde047",
                  fontSize: 13,
                  margin: "0 0 16px",
                  fontWeight: 600,
                }}
              >
                שאלת הבנה — ענה נכון כדי להמשיך:
              </p>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  lineHeight: 1.4,
                  margin: "0 0 16px",
                  color: "#e2e8f0",
                  fontFamily: FS,
                }}
              >
                {penaltyQ.q}
              </h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {penaltyQ.choices.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (i === penaltyQ.correct) {
                        setPenaltyQError(false);
                        evalLockRef.current = false;
                        nextQuestion();
                      } else {
                        setPenaltyQError(true);
                        setTimeout(() => setPenaltyQError(false), 700);
                      }
                    }}
                    style={{
                      background:
                        penaltyQError && i !== penaltyQ.correct
                          ? "rgba(185,28,28,0.3)"
                          : "#0f172a",
                      border: `1px solid ${
                        penaltyQError && i !== penaltyQ.correct
                          ? "#ef4444"
                          : "#334155"
                      }`,
                      color: "#fff",
                      padding: 14,
                      borderRadius: 12,
                      fontSize: 15,
                      cursor: "pointer",
                      textAlign: "right",
                      fontFamily: F,
                      animation: penaltyQError ? "wrongShake 0.4s" : "none",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
              {penaltyQError && (
                <p
                  style={{
                    color: "#ef4444",
                    fontWeight: 700,
                    marginTop: 10,
                    fontSize: 13,
                  }}
                >
                  לא נכון — נסה שוב!
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ═══ STALLED ═══ */}
      {phase === "stalled" && (
        <div
          dir="rtl"
          style={{
            fontFamily: F,
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#020617",
            textAlign: "center",
            padding: 24,
          }}
        >
          <AlertTriangle size={72} color="#ef4444" />
          <h2 style={{ fontSize: 32, fontWeight: 800, margin: "14px 0 6px" }}>
            הרכב נתקע!
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 16, marginBottom: 28 }}>
            שלוש שגיאות ברצף. קח נשימה!
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => {
                setConsecutiveErrors(0);
                setFeedback(null);
                setExplanation(null);
                setPhase("driving");
                speedRef.current = selectedVehicle.speedLimit;
                graceUntilRef.current = performance.now() + 3000;
              }}
              style={{
                background: "linear-gradient(135deg,#facc15,#f59e0b)",
                color: "#1e293b",
                border: "none",
                padding: "12px 28px",
                borderRadius: 50,
                fontSize: 16,
                fontWeight: 800,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: F,
              }}
            >
              <RotateCcw size={18} /> המשך
            </button>
            <button
              onClick={goToGarage}
              style={{
                background: "#334155",
                color: "#fff",
                border: "none",
                padding: "12px 28px",
                borderRadius: 50,
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: F,
              }}
            >
              <Home size={18} /> מוסך
            </button>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════
         DRIVING UI
       ═══════════════════════════════ */}
      {["driving", "gas_station"].includes(phase) && (
        <div
          dir="rtl"
          style={{
            fontFamily: F,
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            overflow: "hidden",
            background: "#020617",
          }}
        >
          {/* Road */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "0 0 36%",
              minHeight: 150,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg,#0f172a,#020617)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                perspective: 600,
                perspectiveOrigin: "50% 40%",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "-50%",
                  right: "-50%",
                  top: "30%",
                  bottom: 0,
                  transformOrigin: "50% 100%",
                  transform: `rotateX(65deg) rotateY(${
                    carLane * 5
                  }deg) translateX(${carLane * -120}px)`,
                  transition: "transform 0.35s",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg,#1e293b,#0f172a)",
                    borderLeft: "5px solid #ca8a04",
                    borderRight: "5px solid #ca8a04",
                  }}
                />
                {[33, 66].map((pos, li) => (
                  <div
                    key={li}
                    style={{
                      position: "absolute",
                      left: `${pos}%`,
                      top: 0,
                      bottom: 0,
                      width: 3,
                      overflow: "hidden",
                    }}
                  >
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        style={{
                          position: "absolute",
                          width: "100%",
                          height: 36,
                          background: "rgba(255,255,255,0.55)",
                          top: ((i * 60 + roadOffset) % 1200) - 60,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Back to garage button */}
            <button
              onClick={goToGarage}
              style={{
                position: "absolute",
                top: 6,
                right: 10,
                zIndex: 20,
                background: "rgba(30,41,59,0.8)",
                border: "1px solid #334155",
                borderRadius: 10,
                padding: "4px 10px",
                color: "#94a3b8",
                fontSize: 11,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Home size={12} /> מוסך
            </button>

            {/* Hint button */}
            {phase === "driving" && !feedback && curQ.hint && (
              <button
                onClick={useHint}
                disabled={hintUsed || km < 5}
                style={{
                  position: "absolute",
                  top: 6,
                  left: 10,
                  zIndex: 20,
                  background: hintUsed ? "#1e293b" : "rgba(99,102,241,0.8)",
                  border: "none",
                  borderRadius: 10,
                  padding: "4px 10px",
                  color: "#fff",
                  fontSize: 11,
                  cursor: "pointer",
                }}
              >
                <Radio size={13} style={{ verticalAlign: "middle" }} /> רמז
              </button>
            )}
            {showHint && (
              <div
                style={{
                  position: "absolute",
                  top: 28,
                  left: 10,
                  zIndex: 21,
                  background: "rgba(99,102,241,0.9)",
                  padding: "6px 12px",
                  borderRadius: 10,
                  fontSize: 13,
                  maxWidth: 200,
                }}
              >
                {curQ.hint}
              </div>
            )}

            {/* Question card */}
            {phase === "driving" && (
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 20,
                  width: "100%",
                  maxWidth: 420,
                  padding: "0 50px",
                  textAlign: "center",
                }}
              >
                {curQ.type === "turbo" && (
                  <div
                    style={{
                      background: "#a855f7",
                      color: "#fff",
                      padding: "2px 12px",
                      borderRadius: "10px 10px 0 0",
                      fontSize: 11,
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <Zap size={12} /> ברכה {turboStep + 1} מתוך{" "}
                    {curQ.steps?.length || 1}
                  </div>
                )}
                {curQ.type !== "turbo" && (
                  <div
                    style={{
                      background: curQ.type === "brake" ? "#64748b" : "#facc15",
                      color: curQ.type === "brake" ? "#fff" : "#1e293b",
                      padding: "2px 12px",
                      borderRadius: "10px 10px 0 0",
                      fontSize: 10,
                      fontWeight: 700,
                      display: "inline-block",
                    }}
                  >
                    מה הברכה?
                  </div>
                )}
                <div
                  style={{
                    borderRadius: "0 0 14px 14px",
                    padding: "10px 14px",
                    background:
                      feedback === "correct" || feedback === "turbo_step"
                        ? "rgba(21,128,61,0.95)"
                        : feedback === "brake_correct"
                        ? "rgba(21,128,61,0.95)"
                        : feedback === "wrong"
                        ? "rgba(185,28,28,0.95)"
                        : "rgba(15,23,42,0.95)",
                    border: "2px solid rgba(250,204,21,0.2)",
                    borderTop: "none",
                    animation: feedback === "wrong" ? "wrongShake 0.4s" : "",
                  }}
                >
                  <h2
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      margin: 0,
                      fontFamily: FS,
                    }}
                  >
                    {curQ.event}
                  </h2>
                </div>
              </div>
            )}

            {/* Overheat */}
            {feedback === "overheat" && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 35,
                  background: "rgba(127,29,29,0.7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    background: "#1e293b",
                    padding: "16px 24px",
                    borderRadius: 16,
                    border: "2px solid #ef4444",
                    textAlign: "center",
                  }}
                >
                  <ThermometerSun size={36} color="#ef4444" />
                  <p style={{ margin: "8px 0 0", fontWeight: 700 }}>
                    המנוע רותח!
                  </p>
                </div>
              </div>
            )}

            {/* Brachah warning overlay — "ברוך אתה ה'..." */}
            {brachahWarning && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 36,
                  background: "rgba(0,0,0,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    background: "rgba(30,41,59,0.95)",
                    border: "2px solid #f97316",
                    borderRadius: 16,
                    padding: "14px 24px",
                    textAlign: "center",
                    animation: "brachahReveal 0.15s",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 22,
                      fontWeight: 900,
                      color: "#f97316",
                      fontFamily: FS,
                    }}
                  >
                    ברוך אתה ה'...
                  </p>
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: 11,
                      color: "#ef4444",
                      fontWeight: 700,
                    }}
                  >
                    לחץ בלם כדי לבטל!
                  </p>
                </div>
              </div>
            )}

            {/* למדני חוקך */}
            {feedback === "lamdeini" && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 36,
                  background: "rgba(120,53,15,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    background: "rgba(30,41,59,0.97)",
                    border: "2px solid #f97316",
                    borderRadius: 16,
                    padding: "16px 28px",
                    textAlign: "center",
                    animation: "lamdeiniPop 0.35s",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 20,
                      fontWeight: 900,
                      color: "#f97316",
                      fontFamily: FS,
                    }}
                  >
                    למדני חוקך!
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 12,
                      color: "#fcd34d",
                    }}
                  >
                    ניצלת בזמן — ₋10 קמ"ש בלבד
                  </p>
                </div>
              </div>
            )}

            {/* ברכה לבטלה */}
            {feedback === "bracha_levatala" && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 36,
                  background: "rgba(127,29,29,0.75)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    background: "rgba(30,41,59,0.97)",
                    border: "2px solid #ef4444",
                    borderRadius: 16,
                    padding: "16px 28px",
                    textAlign: "center",
                    animation: "wrongShake 0.4s",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 20,
                      fontWeight: 900,
                      color: "#ef4444",
                      fontFamily: FS,
                    }}
                  >
                    ברכה לבטלה!
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 12,
                      color: "#fca5a5",
                    }}
                  >
                    ברוך שם כבוד מלכותו לעולם ועד
                  </p>
                </div>
              </div>
            )}

            {/* Turbo flash */}
            {feedback === "turbo_step" && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 35,
                  background: "rgba(168,85,247,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <Zap size={56} color="#facc15" />
              </div>
            )}

            {/* Brake correct flash */}
            {feedback === "brake_correct" && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 35,
                  background: "rgba(21,128,61,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <Octagon size={48} color="#22c55e" />
              </div>
            )}

            {/* Explanation toast */}
            {explanation && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  zIndex: 40,
                  background: "rgba(15,23,42,0.95)",
                  padding: "8px 16px",
                  borderTop: "2px solid #facc15",
                  textAlign: "center",
                  animation: "toastIn 0.3s",
                }}
              >
                <p
                  style={{
                    fontSize: 13,
                    color: "#fde047",
                    margin: 0,
                    fontFamily: F,
                  }}
                >
                  {explanation}
                </p>
              </div>
            )}

            {/* Gas station overlay */}
            {phase === "gas_station" && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 50,
                  background: "rgba(0,0,0,0.92)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 20,
                }}
              >
                <Fuel size={48} color="#facc15" />
                <h3
                  style={{
                    color: "#facc15",
                    fontSize: 20,
                    margin: "10px 0 4px",
                    fontFamily: FS,
                  }}
                >
                  תחנת דלק
                </h3>
                <div
                  style={{
                    background: "#1e293b",
                    padding: 20,
                    borderRadius: 20,
                    border: "2px solid #facc15",
                    width: "100%",
                    maxWidth: 380,
                    marginTop: 8,
                    textAlign: "center",
                  }}
                >
                  <p
                    style={{ color: "#e2e8f0", fontSize: 14, lineHeight: 1.5 }}
                  >
                    {currentTip.text}
                  </p>
                  <p
                    style={{
                      color: "#94a3b8",
                      fontSize: 12,
                      margin: "8px 0 4px",
                    }}
                  >
                    הקלד: <b style={{ color: "#facc15" }}>{currentTip.word}</b>
                  </p>
                  <input
                    autoFocus
                    value={typingInput}
                    onChange={handleGasTyping}
                    dir="rtl"
                    style={{
                      background: "#000",
                      border: "2px solid #facc15",
                      textAlign: "center",
                      fontSize: 22,
                      color: "#fff",
                      padding: 10,
                      borderRadius: 14,
                      width: "100%",
                      marginTop: 6,
                    }}
                    placeholder={currentTip.word}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Wheel */}
          <div
            style={{
              position: "relative",
              flex: "0 0 auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: -44,
              zIndex: 25,
              pointerEvents: "none",
              height: 150,
            }}
          >
            <GamerWheel
              size={240}
              rotation={steeringAngle}
              speed={displaySpeed}
              maxSpeed={180}
              heat={displayHeat}
              isActive={isAccelerating || isBraking}
            />
          </div>

          {/* Answers + Controls */}
          <div
            style={{
              background: "linear-gradient(180deg,#0a0a15,#0f172a)",
              zIndex: 30,
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "0 10px 6px",
              justifyContent: "center",
              gap: 6,
              marginTop: -24,
            }}
          >
            {/* Heat bar */}
            <div style={{ padding: "0 4px", marginBottom: 2 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <ThermometerSun
                  size={12}
                  color={displayHeat > 80 ? "#ef4444" : "#64748b"}
                />
                <div
                  style={{
                    flex: 1,
                    height: 5,
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 8,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      borderRadius: 8,
                      width: `${displayHeat}%`,
                      background:
                        displayHeat > 80
                          ? "linear-gradient(90deg,#f97316,#ef4444)"
                          : displayHeat > 50
                          ? "linear-gradient(90deg,#3b82f6,#f97316)"
                          : "linear-gradient(90deg,#3b82f6,#60a5fa)",
                      boxShadow: displayHeat > 80 ? "0 0 8px #ef4444" : "none",
                      transition: "width 0.15s",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: 10,
                    fontFamily: "'Orbitron',monospace",
                    color: displayHeat > 80 ? "#ef4444" : "#64748b",
                    minWidth: 28,
                    textAlign: "left",
                  }}
                >
                  {displayHeat}%
                </span>
              </div>
            </div>

            {/* Choice buttons */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 8,
              }}
            >
              {choices.map((ch, idx) => {
                const act = activeIdx.current === idx && isAccelerating;
                let bg = "linear-gradient(180deg,#1e293b,#151d2e)",
                  bb = "4px solid #0f172a",
                  shadow = "none",
                  bc = "rgba(255,255,255,0.06)";
                if (act) {
                  bg = "linear-gradient(180deg,#2563eb,#1d4ed8)";
                  bb = "4px solid #1e40af";
                  shadow = "0 0 20px rgba(37,99,235,0.4)";
                  bc = "#3b82f6";
                } else if (
                  (feedback === "correct" || feedback === "turbo_step") &&
                  idx === correctI
                ) {
                  bg = "linear-gradient(180deg,#16a34a,#15803d)";
                  bb = "4px solid #166534";
                  shadow = "0 0 16px rgba(22,163,74,0.4)";
                  bc = "#22c55e";
                } else if (feedback === "wrong" && idx === activeIdx.current) {
                  bg = "linear-gradient(180deg,#dc2626,#b91c1c)";
                  bb = "4px solid #991b1b";
                  shadow = "0 0 16px rgba(220,38,38,0.4)";
                  bc = "#ef4444";
                }
                return (
                  <button
                    key={idx}
                    disabled={phase !== "driving" || feedback !== null}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      startAccel(idx);
                    }}
                    onPointerUp={(e) => {
                      e.preventDefault();
                      stopAndEval();
                    }}
                    onPointerLeave={() => {
                      if (isAccelerating) stopAndEval();
                    }}
                    style={{
                      background: bg,
                      border: `1.5px solid ${bc}`,
                      borderBottom: bb,
                      borderRadius: 14,
                      padding: "12px 8px",
                      color: "#fff",
                      cursor: "pointer",
                      minHeight: 64,
                      transform: act
                        ? "scale(0.95) translateY(2px)"
                        : "scale(1)",
                      transition: "transform 0.12s,box-shadow 0.2s",
                      fontFamily: FS,
                      boxShadow: shadow,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}
                    >
                      {ch}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Brake button */}
            <button
              onPointerDown={(e) => {
                e.preventDefault();
                startBrake();
              }}
              onPointerUp={(e) => {
                e.preventDefault();
                stopBrake();
              }}
              onPointerLeave={stopBrake}
              style={{
                height: 44,
                borderRadius: 12,
                border: `1.5px solid ${
                  brachahWarning
                    ? "#f97316"
                    : feedback === "brake_correct"
                    ? "#22c55e"
                    : "rgba(239,68,68,0.3)"
                }`,
                background: isBraking
                  ? "linear-gradient(180deg,#dc2626,#b91c1c)"
                  : feedback === "brake_correct"
                  ? "linear-gradient(180deg,#16a34a,#15803d)"
                  : brachahWarning
                  ? "linear-gradient(180deg,#c2410c,#9a3412)"
                  : "linear-gradient(180deg,rgba(127,29,29,0.25),rgba(127,29,29,0.15))",
                color:
                  isBraking || feedback === "brake_correct" || brachahWarning
                    ? "#fff"
                    : "#f87171",
                cursor: "pointer",
                fontFamily: F,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 0.5,
                boxShadow: brachahWarning
                  ? "0 0 24px rgba(249,115,22,0.8)"
                  : isBraking
                  ? "0 0 20px rgba(239,68,68,0.4)"
                  : feedback === "brake_correct"
                  ? "0 0 20px rgba(34,197,94,0.4)"
                  : "none",
                animation: brachahWarning ? "brakeGlow 0.4s infinite" : "none",
                transition: "all 0.15s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Octagon size={16} />{" "}
              {brachahWarning
                ? "⚡ בלום עכשיו!"
                : isBraking
                ? "בולם!"
                : feedback === "brake_correct"
                ? "נכון! לא מברכים ✓"
                : "לא מברכים! (↓)"}
            </button>
          </div>

          <DigitalDash
            speed={displaySpeed}
            heat={displayHeat}
            km={km}
            combo={combo}
          />
        </div>
      )}
    </>
  );
}
