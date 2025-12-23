import React, { useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import { motion } from "framer-motion";

const AudioRecorder = ({ onRecordingComplete, isProcessing }) => {
  const mediaRecorderRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks = [];

      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        onRecordingComplete(blob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Timer for recording duration
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert("Unable to access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      {/* Circular Recording Button */}
      <motion.button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isProcessing}
        className={`
          relative w-32 h-32 rounded-full font-semibold text-white
          transition-all duration-300 flex items-center justify-center
          disabled:opacity-50 disabled:cursor-not-allowed
          ${
            isRecording
              ? "bg-red-500 hover:bg-red-600"
              : "bg-blue-600 hover:bg-blue-700"
          }
        `}
        whileHover={!isProcessing ? { scale: 1.05 } : {}}
        whileTap={!isProcessing ? { scale: 0.95 } : {}}
      >
        {/* Pulsing ring when recording */}
        {isRecording && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-red-500"
              animate={{ scale: [1, 1.2], opacity: [1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </>
        )}

        {/* Button icon */}
        <div className="relative z-10 flex items-center justify-center gap-2">
          {isRecording ? (
            <Square size={24} fill="currentColor" />
          ) : (
            <Mic size={24} />
          )}
        </div>
      </motion.button>

      {/* Status Text and Timer */}
      <div className="text-center">
        <p className="text-sm font-medium text-gray-600 mb-2">
          {isProcessing
            ? "Processing your pain description..."
            : isRecording
              ? "Recording..."
              : "Describe your pain"}
        </p>

        {isRecording && (
          <p className="text-lg font-mono text-red-500">{formatTime(recordingTime)}</p>
        )}
      </div>

      {/* Helper Text */}
      {!isRecording && !isProcessing && (
        <motion.p
          className="text-sm text-gray-500 text-center max-w-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Click the button and describe your pain in as much detail as possible.
          Include location, intensity, and when it started.
        </motion.p>
      )}
    </div>
  );
};

export default AudioRecorder;
