
import React, { useEffect, useRef, useState } from "react";
import {
  FaceLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const animationRef = useRef(null);

  const [status, setStatus] = useState("Initializing...");
  const [expression, setExpression] = useState("Unknown");
  const [scores, setScores] = useState({});
  const [faceDetected, setFaceDetected] = useState(false);
  const mountedRef = useRef(false);
  const lastVideoTimeRef = useRef(-1);

  // let lastVideoTime = -1;

  async function initialize() {
    try {
      setStatus("Loading MediaPipe...");

      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      const landmarker = await FaceLandmarker.createFromOptions(
        vision,
        {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numFaces: 1,
          outputFaceBlendshapes: true,
        }
      );

      if (!mountedRef.current) {
        landmarker.close();
        return;
      }

      landmarkerRef.current = landmarker;

      setStatus("Requesting camera access...");

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      videoRef.current.srcObject = stream;

      await videoRef.current.play();

      if (!mountedRef.current) return;

      setStatus("Camera active");

      // detect();
    } catch (error) {
      console.error("Face detection error:", error);

      if (mountedRef.current) {
        setStatus(
          error.name === "NotAllowedError"
            ? "Camera permission denied"
            : "Initialization failed"
        );
      }
    }
  }

  function detect() {
    if (!mountedRef.current) return;

    try {
      const video = videoRef.current;
      const detector = landmarkerRef.current;

      if (
        video &&
        detector &&
        video.readyState >= 2 &&
        video.currentTime !== lastVideoTimeRef.current
      ) {
        lastVideoTimeRef.current = video.currentTime;

        const result = detector.detectForVideo(
          video,
          performance.now()
        );

        const categories =
          result.faceBlendshapes?.[0]?.categories;

        if (categories?.length) {
          const blendshapes = {};

          categories.forEach((item) => {
            blendshapes[item.categoryName] = item.score;
          });

          setScores(blendshapes);
          setExpression(classifyExpression(blendshapes));
          setFaceDetected(true);
        } else {
          setFaceDetected(false);
          setExpression("No face detected");
          setScores({});
        }
      }
    } catch (error) {
      console.error("Detection error:", error);
    }
  }

  useEffect(() => {
    // let mounted = true;
    mountedRef.current = true;

    initialize();
    return () => {
      mountedRef.current = false;

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });

      landmarkerRef.current?.close();

      streamRef.current = null;
      landmarkerRef.current = null;
    };
  }, []);

  function classifyExpression(s) {
    const smile =
      ((s.mouthSmileLeft || 0) +
        (s.mouthSmileRight || 0)) / 2;

    const frown =
      ((s.mouthFrownLeft || 0) +
        (s.mouthFrownRight || 0)) / 2;

    const browUp = s.browInnerUp || 0;

    const browDown =
      ((s.browDownLeft || 0) +
        (s.browDownRight || 0)) / 2;

    const jawOpen = s.jawOpen || 0;

    const eyeWide =
      ((s.eyeWideLeft || 0) +
        (s.eyeWideRight || 0)) / 2;

    if (smile > 0.5) return "Happy / Smiling";

    if (jawOpen > 0.6 && (browUp > 0.3 || eyeWide > 0.3)) {
      return "Surprised";
    }

    if (frown > 0.15 && smile < 0.1) {
      return "Sad";
    }

    if (frown > 0.4) return "Frowning";

    if (browDown > 0.5) return "Brows Lowered";

    if (jawOpen > 0.5) return "Mouth Open";

    return "Neutral";
  }

  return (
    <div style={styles.container}>
      <h2>Real-time Face Expression Detection</h2>

      <p>
        Status: <strong>{status}</strong>
      </p>

      <div style={styles.videoContainer}>
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={styles.video}
        />
        <button onClick={detect} disabled={status!== "Camera active"}>Detect expression</button>
      </div>

      <div style={styles.result}>
        <h3>
          {faceDetected
            ? `Expression: ${expression}`
            : expression}
        </h3>

        <p>
          Face detected: {faceDetected ? "Yes" : "No"}
        </p>
      </div>

      <div style={styles.scoreContainer}>
        <h3>Facial Blendshape Scores</h3>

        {Object.entries(scores)
          .filter(([, score]) => score > 0.05)
          .sort((a, b) => b[1] - a[1])
          .map(([name, score]) => (
            <div key={name} style={styles.scoreRow}>
              <span>{name}</span>

              <div style={styles.progressBackground}>
                <div
                  style={{
                    ...styles.progress,
                    width: `${score * 100}%`,
                  }}
                />
              </div>

              <span>{(score * 100).toFixed(1)}%</span>
            </div>
          ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },

  videoContainer: {
    width: "100%",
    overflow: "hidden",
    borderRadius: "12px",
    background: "#111",
  },

  video: {
    width: "100%",
    display: "block",
    transform: "scaleX(-1)",
  },

  result: {
    padding: "15px",
    marginTop: "15px",
    borderRadius: "10px",
    background: "#f1f5f9",
  },

  scoreContainer: {
    marginTop: "20px",
  },

  scoreRow: {
    display: "grid",
    gridTemplateColumns: "150px 1fr 55px",
    gap: "10px",
    alignItems: "center",
    marginBottom: "10px",
    fontSize: "13px",
  },

  progressBackground: {
    height: "8px",
    background: "#ddd",
    borderRadius: "10px",
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    background: "#2563eb",
    borderRadius: "10px",
  },
};
