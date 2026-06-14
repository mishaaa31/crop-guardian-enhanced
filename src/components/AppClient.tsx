'use client';

import { useState } from "react";
import { Leaf, LayoutDashboard, SearchCode, MessageSquare, Calendar as CalendarIcon, History as HistoryIcon, Sun, HelpCircle } from "lucide-react";
import Dashboard from "./Dashboard";
import Analyzer from "./Analyzer";
import Assistant from "./Assistant";
import Calendar from "./Calendar";
import History from "./History";
import { demoScans } from "../data/cropData";

// Define TypeScript Interfaces
export interface Treatment {
  name: string;
  description: string;
  urgency: string;
}

export interface ScanRecord {
  id: string;
  name: string;
  emoji: string;
  cropType: string;
  cropEmoji: string;
  diseaseName: string;
  diseaseScientific: string;
  confidence: number;
  severity: string;
  description: string;
  treatments: Treatment[];
  timestamp: string;
}

// Initial mock records to pre-populate the UI on first load
const initialMockRecords: ScanRecord[] = [
  {
    ...demoScans[0], // Tomato Late Blight
    id: "mock-1",
    confidence: 96,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
  },
  {
    ...demoScans[1], // Corn Common Rust
    id: "mock-2",
    confidence: 93,
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() // 1 day ago
  },
  {
    ...demoScans[5], // Healthy Leaf
    id: "mock-3",
    confidence: 99,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
  }
];

export default function AppClient() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [records, setRecords] = useState<ScanRecord[]>(() => {
    const saved = localStorage.getItem("greenguard_records");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialMockRecords;
      }
    } else {
      localStorage.setItem("greenguard_records", JSON.stringify(initialMockRecords));
      return initialMockRecords;
    }
  });
  const [theme, setTheme] = useState<string>(() => {
    return localStorage.getItem("greenguard_theme") || "emerald";
  });
  const [greeting] = useState<string>(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  });

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("greenguard_theme", newTheme);
  };

  // Add record
  const handleAddRecord = (record: Omit<ScanRecord, "id">) => {
    const newRecord: ScanRecord = {
      ...record,
      id: `scan-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    setRecords((prev) => {
      const updated = [newRecord, ...prev];
      localStorage.setItem("greenguard_records", JSON.stringify(updated));
      return updated;
    });
  };

  // Delete record
  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      localStorage.setItem("greenguard_records", JSON.stringify(updated));
      return updated;
    });
  };

  // Clear all history
  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear all diagnostic scan history? This action cannot be undone.")) {
      setRecords([]);
      localStorage.setItem("greenguard_records", JSON.stringify([]));
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard setActiveTab={setActiveTab} records={records} />;
      case "analyzer":
        return <Analyzer onAddRecord={handleAddRecord} />;
      case "assistant":
        return <Assistant />;
      case "crop-calendar":
        return <Calendar />;
      case "scan-records":
        return (
          <History 
            records={records} 
            onDeleteRecord={handleDeleteRecord} 
            onClearHistory={handleClearHistory} 
          />
        );
      default:
        return <Dashboard setActiveTab={setActiveTab} records={records} />;
    }
  };

  return (
    <div className={`app-container theme-${theme}`}>
      {/* Floating ambient particles for visual depth */}
      <div className="ambient-particles">
        <div className="particle" style={{ left: "5%", width: "8px", height: "8px", animationDelay: "0s", animationDuration: "14s" }}></div>
        <div className="particle" style={{ left: "25%", width: "12px", height: "12px", animationDelay: "2s", animationDuration: "18s" }}></div>
        <div className="particle" style={{ left: "45%", width: "6px", height: "6px", animationDelay: "4s", animationDuration: "12s" }}></div>
        <div className="particle" style={{ left: "65%", width: "10px", height: "10px", animationDelay: "1s", animationDuration: "16s" }}></div>
        <div className="particle" style={{ left: "85%", width: "14px", height: "14px", animationDelay: "5s", animationDuration: "20s" }}></div>
      </div>

      {/* App Sidebar */}
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo-circle">
            <Leaf size={22} className="brand-logo" />
          </div>
          <div className="brand-text">
            <h2>GreenGuardAi</h2>
            <span>Crop Diagnostics</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>

          <button 
            className={`nav-item ${activeTab === "analyzer" ? "active" : ""}`}
            onClick={() => setActiveTab("analyzer")}
          >
            <SearchCode size={20} />
            <span>Analyzer</span>
          </button>

          <button 
            className={`nav-item ${activeTab === "assistant" ? "active" : ""}`}
            onClick={() => setActiveTab("assistant")}
          >
            <MessageSquare size={20} />
            <span>AI Assistant</span>
          </button>

          <button 
            className={`nav-item ${activeTab === "crop-calendar" ? "active" : ""}`}
            onClick={() => setActiveTab("crop-calendar")}
          >
            <CalendarIcon size={20} />
            <span>Crop Calendar</span>
          </button>

          <button 
            className={`nav-item ${activeTab === "scan-records" ? "active" : ""}`}
            onClick={() => setActiveTab("scan-records")}
          >
            <HistoryIcon size={20} />
            <span>Scan Records</span>
          </button>
        </nav>

        {/* Visual Accent Theme Customizer */}
        <div className="theme-selector-card">
          <span className="theme-selector-title">Accent Palette</span>
          <div className="theme-chips">
            <button 
              className={`theme-chip emerald ${theme === "emerald" ? "active" : ""}`} 
              onClick={() => handleThemeChange("emerald")}
              title="Emerald Canopy"
            ></button>
            <button 
              className={`theme-chip autumn ${theme === "autumn" ? "active" : ""}`} 
              onClick={() => handleThemeChange("autumn")}
              title="Autumn Grove"
            ></button>
            <button 
              className={`theme-chip ocean ${theme === "ocean" ? "active" : ""}`} 
              onClick={() => handleThemeChange("ocean")}
              title="Ocean Mist"
            ></button>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="footer-status-pill">
            <div className="status-dot pulsing"></div>
            <span>Database Online</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="app-main-content">
        {/* Top Header */}
        <header className="app-top-header">
          <div className="search-placeholder-bar">
            <span>{greeting}, Gardener • Smart Gardening System</span>
          </div>
          
          <div className="top-header-right">
            <div className="weather-pill">
              <Sun size={16} className="text-orange" />
              <span>24°C • Spring</span>
            </div>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="docs-link"
              title="Help & Documentation"
            >
              <HelpCircle size={20} />
            </a>
          </div>
        </header>

        {/* Dynamic Render Section */}
        <section className="tab-render-section">
          {renderActiveTab()}
        </section>
      </main>

      {/* Mobile Navigation Bar */}
      <nav className="mobile-nav-bar">
        <button 
          className={`mobile-nav-item ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeTab === "analyzer" ? "active" : ""}`}
          onClick={() => setActiveTab("analyzer")}
        >
          <SearchCode size={20} />
          <span>Analyzer</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeTab === "assistant" ? "active" : ""}`}
          onClick={() => setActiveTab("assistant")}
        >
          <MessageSquare size={20} />
          <span>Assistant</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeTab === "crop-calendar" ? "active" : ""}`}
          onClick={() => setActiveTab("crop-calendar")}
        >
          <CalendarIcon size={20} />
          <span>Calendar</span>
        </button>
        <button 
          className={`mobile-nav-item ${activeTab === "scan-records" ? "active" : ""}`}
          onClick={() => setActiveTab("scan-records")}
        >
          <HistoryIcon size={20} />
          <span>Records</span>
        </button>
      </nav>
    </div>
  );
}
