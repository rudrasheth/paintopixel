import React, { useState } from "react";
import { motion } from "framer-motion";
import { Loader } from "lucide-react";
import AudioRecorder from "./components/AudioRecorder";
import ReportView from "./components/ReportView";

function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [error, setError] = useState(null);

  const handleRecordingComplete = async (audioBlob) => {
    setIsProcessing(true);
    setError(null);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");

      // Get API URL from environment or default to localhost
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";

      // Send to backend
      const response = await fetch(`${apiUrl}/api/process-pain`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to process pain description");
      }

      const data = await response.json();
      setAnalysisData(data);
    } catch (err) {
      console.error("Error processing audio:", err);
      setError(
        err.message ||
          "An error occurred. Please ensure the backend is running on port 8000."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setAnalysisData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">P2P</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Pain-to-Pixel
              </h1>
              <p className="text-xs text-gray-500">
                AI-Powered Pain Visualization
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Error State */}
        {error && (
          <motion.div
            className="mb-8 p-4 rounded-lg border border-red-200 bg-red-50"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-red-800">
              <span className="font-semibold">Error:</span> {error}
            </p>
          </motion.div>
        )}

        {/* Loading State */}
        {isProcessing && (
          <motion.div
            className="flex flex-col items-center justify-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Loader className="w-12 h-12 text-blue-600" />
            </motion.div>
            <p className="mt-4 text-gray-600 font-medium">
              Analyzing your pain description...
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Generating 3D visualization and clinical assessment
            </p>
          </motion.div>
        )}

        {/* Main Content - Audio Recorder or Report */}
        {!isProcessing && !analysisData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="w-full max-w-md">
              <motion.div
                className="bg-white rounded-2xl p-12 border border-gray-200 shadow-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-semibold text-gray-900 text-center mb-2">
                  Describe Your Pain
                </h2>
                <p className="text-center text-gray-600 text-sm mb-8">
                  Use your voice to describe your pain in detail. Our AI will
                  generate a visualization to help with diagnosis.
                </p>

                <AudioRecorder
                  onRecordingComplete={handleRecordingComplete}
                  isProcessing={isProcessing}
                />
              </motion.div>

              {/* Info Cards */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {[
                  {
                    title: "Detailed Description",
                    description:
                      "Include pain location, intensity, and triggers",
                  },
                  {
                    title: "Medical Context",
                    description:
                      "Mention relevant medical history or recent events",
                  },
                  {
                    title: "Symptom Timeline",
                    description: "Describe when pain started and its progression",
                  },
                  {
                    title: "Impact",
                    description:
                      "Explain how pain affects your daily activities",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-lg p-4 border border-gray-200"
                  >
                    <h3 className="font-medium text-gray-900 text-sm mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600">{item.description}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Report View */}
        {analysisData && !isProcessing && (
          <ReportView data={analysisData} onBack={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-gray-500 text-center">
            Pain-to-Pixel © 2025. This tool is for informational purposes only
            and not a substitute for professional medical advice.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
