import React, { useState, useRef } from "react";
import { Upload, RefreshCw, ShieldCheck } from "lucide-react";
import { demoScans } from "../data/cropData";
import { ScanRecord } from "./AppClient";

interface AnalyzerProps {
  onAddRecord: (record: Omit<ScanRecord, "id">) => void;
}

interface DemoImages {
  [key: string]: string;
}

export default function Analyzer({ onAddRecord }: AnalyzerProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [scanning, setScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [result, setResult] = useState<ScanRecord | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Demo scan images mapping
  const demoImages: DemoImages = {
    "tomato-blight": "/src/assets/tomato_late_blight.png",
    "corn-rust": "/src/assets/corn_common_rust.png",
    "grape-mildew": "/src/assets/grape_powdery_mildew.png",
    "apple-scab": "/src/assets/apple_scab.png",
    "potato-blight": "/src/assets/potato_late_blight.png",
    "healthy-leaf": "/src/assets/healthy_green_leaf.png"
  };

  const startScan = (scanProfile: Omit<ScanRecord, "timestamp">, isDemo: boolean = false, imageSrc: string | null = null) => {
    setScanning(true);
    setScanProgress(0);
    setResult(null);
    
    // Set preview URL
    if (isDemo) {
      setPreviewUrl(imageSrc);
    }

    let progress = 0;
    const interval = setInterval(() => {
      progress += 4;
      if (progress > 100) progress = 100;
      setScanProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setScanning(false);
          const finalResult = {
            ...scanProfile,
            confidence: isDemo ? scanProfile.confidence : Math.floor(Math.random() * 10) + 88,
            timestamp: new Date().toISOString()
          };
          setResult(finalResult);
          // Automatically save scan to history
          onAddRecord(finalResult);
        }, 500);
      }
    }, 120);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      
      const randomIndex = Math.floor(Math.random() * demoScans.length);
      const chosenProfile = demoScans[randomIndex];
      
      startScan(chosenProfile, false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      
      const randomIndex = Math.floor(Math.random() * demoScans.length);
      const chosenProfile = demoScans[randomIndex];
      
      startScan(chosenProfile, false);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const getSeverityClass = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "healthy":
        return "badge-healthy";
      case "low":
        return "badge-low";
      case "medium":
        return "badge-medium";
      case "high":
        return "badge-high";
      default:
        return "badge-critical";
    }
  };

  return (
    <div className="analyzer-container">
      <div className="analyzer-header animate-fade-in">
        <h1>Pathogen Classifier AI</h1>
        <p className="subtitle">AI-powered diagnosis of crop leaf abnormalities, pathogen blemishes, and cellular anomalies</p>
      </div>

      <div className="analyzer-content animate-slide-up">
        {/* Left Side: Upload & Scanners */}
        <div className="scanner-section">
          <h2 className="scanner-section-heading">Upload Leaf Tissue Photograph</h2>
          {/* Main Upload Dropzone */}
          <div 
            className={`upload-dropzone ${scanning ? "scanning" : ""}`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={!scanning ? triggerUpload : undefined}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
              disabled={scanning}
            />

            {previewUrl ? (
              <div className="preview-container">
                <img src={previewUrl} alt="Leaf preview" className="leaf-preview-img" />
                {scanning && (
                  <>
                    <div className="laser-overlay">
                      <div className="laser-line"></div>
                    </div>
                    {/* Bounding box target overlay */}
                    <div className="scanning-reticle"></div>
                    <div className="scanning-nodes">
                      <div className="node n1"></div>
                      <div className="node n2"></div>
                      <div className="node n3"></div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="dropzone-prompt">
                <div className="upload-icon-circle">
                  <Upload size={32} />
                </div>
                <h3>Drag & Drop Leaf Photo</h3>
                <p>or click to browse your system (supports JPG, PNG)</p>
              </div>
            )}

            {scanning && (
              <div className="scanning-status-bar">
                <div className="scanning-percentage">Scanning Leaf Structure... {scanProgress}%</div>
                <div className="scanning-progress-track">
                  <div className="scanning-progress-fill" style={{ width: `${scanProgress}%` }}></div>
                </div>

                {/* Pipeline Checklist */}
                <div className="pipeline-checklist">
                  <div className={`pipeline-step ${scanProgress >= 5 ? "active" : ""} ${scanProgress >= 35 ? "done" : ""}`}>
                    <span className="step-check">{scanProgress >= 35 ? "✓" : "○"}</span>
                    <span className="step-txt">Isolating leaf contour vectors</span>
                  </div>
                  <div className={`pipeline-step ${scanProgress >= 35 ? "active" : ""} ${scanProgress >= 75 ? "done" : ""}`}>
                    <span className="step-check">{scanProgress >= 75 ? "✓" : "○"}</span>
                    <span className="step-txt">Locating necrotized cellular spots</span>
                  </div>
                  <div className={`pipeline-step ${scanProgress >= 75 ? "active" : ""} ${scanProgress >= 100 ? "done" : ""}`}>
                    <span className="step-check">{scanProgress >= 100 ? "✓" : "○"}</span>
                    <span className="step-txt">Matching weights with pathogen database</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Try Demo Leaves */}
          <div className="demo-leaves-section">
            <h4>Select Diagnostic Simulation Sample</h4>
            <p className="demo-sub">Select one of our preset diseased or healthy leaves to see the AI diagnostic pipeline in action</p>
            <div className="demo-grid">
              {demoScans.map((scan) => {
                const imgPath = demoImages[scan.id];
                return (
                  <button 
                    key={scan.id} 
                    className="demo-leaf-btn"
                    disabled={scanning}
                    onClick={(e) => {
                      e.stopPropagation();
                      startScan(scan, true, imgPath);
                    }}
                  >
                    <span className="demo-leaf-emoji">{scan.emoji}</span>
                    <span className="demo-leaf-label">{scan.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Diagnosis Results */}
        <div className="result-section">
          <h2 className="scanner-section-heading">Leaf Tissue Diagnosis Report</h2>
          {result ? (
            <div className="diagnosis-result-card animate-slide-up">
              <div className="result-card-header">
                <div>
                  <h3 className="result-title">AI Diagnostics Summary</h3>
                  <p className="result-time">Scanned on {new Date(result.timestamp).toLocaleTimeString()} at {new Date(result.timestamp).toLocaleDateString()}</p>
                </div>
                <span className={`severity-badge ${getSeverityClass(result.severity)}`}>
                  {result.severity} Severity
                </span>
              </div>

              <div className="result-summary-block">
                <div className="summary-main">
                  <div className="crop-badge-large">
                    <span className="crop-emoji-large">{result.cropEmoji}</span>
                    <span className="crop-name-large">{result.cropType}</span>
                  </div>
                  <div className="disease-title-block">
                    <h2>{result.diseaseName}</h2>
                    <span className="scientific-name">{result.diseaseScientific}</span>
                  </div>
                </div>

                <div className="confidence-meter-container">
                  <div className="confidence-label">Diagnosis Classifier Confidence</div>
                  <div className="confidence-meter-flex">
                    <span className="confidence-val">{result.confidence}%</span>
                    <div className="confidence-bar-track">
                      <div className="confidence-bar-fill" style={{ width: `${result.confidence}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="result-details">
                <h4>Symptomatic Description</h4>
                <p className="disease-description">{result.description}</p>
              </div>

              <div className="treatments-section">
                <h4>Targeted Remediation & Treatment Plan</h4>
                <div className="treatments-list">
                  {result.treatments.map((treatment, index) => {
                    const isImmediate = treatment.urgency.toLowerCase() === "immediate" || treatment.urgency.toLowerCase() === "within 48h";
                    return (
                      <div key={index} className="treatment-item">
                        <div className="treatment-header">
                          <div className="treatment-title-flex">
                            <span className="treatment-bullet">{index + 1}</span>
                            <span className="treatment-name">{treatment.name}</span>
                          </div>
                          <span className={`urgency-tag ${isImmediate ? "urgent" : "care"}`}>
                            {treatment.urgency}
                          </span>
                        </div>
                        <p className="treatment-desc">{treatment.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button 
                className="reset-btn"
                onClick={() => {
                  setPreviewUrl(null);
                  setResult(null);
                }}
              >
                <RefreshCw size={16} />
                <span>Scan Another Leaf</span>
              </button>
            </div>
          ) : (
            <div className="empty-result-state animate-fade-in">
              {scanning ? (
                <div className="scanning-placeholder">
                  <div className="spinning-loader"></div>
                  <h3>AI Diagnostic Scan in Progress</h3>
                  <p>Comparing crop cellular markers, analyzing tissue blemishes, and estimating pathogen confidence metrics...</p>
                </div>
              ) : (
                <div className="waiting-placeholder">
                  <ShieldCheck size={48} className="text-muted" />
                  <h3>Waiting for Input</h3>
                  <p>Upload a leaf photograph from your garden or choose one of the simulation samples on the left to review the AI diagnostics reports.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
