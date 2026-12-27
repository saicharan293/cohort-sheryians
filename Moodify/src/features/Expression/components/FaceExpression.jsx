import React, { useEffect, useRef, useState } from "react";
import {
  FaceLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const [expression, setExpression] = useState("Initializing...");
  const [scores, setScores] = useState({});

  useEffect(() => {
    let animationId;
    let active = true;

    async function initialize() {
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

      if (!active) {
        landmarker.close();
        return;
      }

      landmarkerRef.current = landmarker;

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      if (!active) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      function detect() {
        if (!active) return;

        const video = videoRef.current;

        if (video && video.readyState >= 2) {
          const result = landmarker.detectForVideo(
            video,
            performance.now()
          );

          const blendshapes = result.faceBlendshapes?.[0]?.categories;

          if (blendshapes) {
            const values = {};

            blendshapes.forEach((item) => {
              values[item.categoryName] = item.score;
            });

            setScores(values);
            setExpression(getExpression(values));
          } else {
            setExpression("No face detected");
          }
        }

        animationId = requestAnimationFrame(detect);
      }

      detect();
    }

    initialize().catch((error) => {
      console.error(error);
      setExpression("Camera or model initialization failed");
    });

    return () => {
      active = false;
      cancelAnimationFrame(animationId);

      landmarkerRef.current?.close();
      landmarkerRef.current = null;

      const stream = videoRef.current?.srcObject;
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  function getExpression(s) {
    const smile =
      ((s.mouthSmileLeft || 0) + (s.mouthSmileRight || 0)) / 2;

    const jawOpen = s.jawOpen || 0;
    const browUp =
      ((s.browInnerUp || 0) +
        (s.browOuterUpLeft || 0) +
        (s.browOuterUpRight || 0)) / 3;

    const frown =
      ((s.mouthFrownLeft || 0) +
        (s.mouthFrownRight || 0)) / 2;

    const browDown =
      ((s.browDownLeft || 0) +
        (s.browDownRight || 0)) / 2;

    if (smile > 0.5) return "Happy / Smiling";
    if (jawOpen > 0.6 && browUp > 0.3) return "Surprised";
    if (frown > 0.4) return "Sad / Frowning";
    if (browDown > 0.5) return "Angry / Frowning";

    return "Neutral";
  }

  return (
    <div>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        width="480"
      />

      <h2>Expression: {expression}</h2>

      <h3>Blendshape Scores</h3>

      {Object.entries(scores).map(([name, score]) => (
        <div key={name}>
          {name}: {(score * 100).toFixed(1)}%
        </div>
      ))}
    </div>
  );
}