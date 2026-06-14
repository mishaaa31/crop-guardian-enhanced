import { useState } from "react";
import { Search, ChevronDown, ChevronUp, Trash2, Download, Filter, HelpCircle } from "lucide-react";
import { ScanRecord } from "./AppClient";

interface HistoryProps {
  records: ScanRecord[];
  onDeleteRecord: (id: string) => void;
  onClearHistory: () => void;
}

export default function History({ records, onDeleteRecord, onClearHistory }: HistoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("All");
  const [selectedCrop, setSelectedCrop] = useState("All");
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const severityFilters = ["All", "Healthy", "Low", "Medium", "High", "Critical"];
  const cropFilters = ["All", "Tomato", "Corn", "Grape", "Apple", "Potato", "General"];

  // Toggle row expansion
  const toggleRow = (id: string) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filter records
  const filteredRecords = records.filter(record => {
    const matchesSearch = 
      record.cropType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.diseaseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.diseaseScientific.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSeverity = selectedSeverity === "All" || record.severity === selectedSeverity;
    const matchesCrop = selectedCrop === "All" || record.cropType === selectedCrop;

    return matchesSearch && matchesSeverity && matchesCrop;
  });

  const getSeverityClass = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "healthy": return "badge-healthy";
      case "low": return "badge-low";
      case "medium": return "badge-medium";
      case "high": return "badge-high";
      default: return "badge-critical";
    }
  };

  // Highlight matched search terms
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) => 
          regex.test(part) ? <span key={i} className="search-highlight">{part}</span> : part
        )}
      </>
    );
  };

  // Export to CSV
  const exportToCSV = () => {
    if (filteredRecords.length === 0) return;

    // Define columns
    const headers = ["Scan ID", "Date", "Time", "Crop", "Diagnosis", "Scientific Name", "Confidence (%)", "Severity"];
    
    // Parse records into CSV rows
    const rows = filteredRecords.map(r => {
      const dateObj = new Date(r.timestamp);
      const date = dateObj.toLocaleDateString();
      const time = dateObj.toLocaleTimeString();
      return [
        r.id,
        date,
        time,
        r.cropType,
        r.diseaseName,
        r.diseaseScientific,
        r.confidence,
        r.severity
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `greenguard_scan_records_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Metrics breakdown
  const totalCount = records.length;
  const healthyCount = records.filter(r => r.severity.toLowerCase() === "healthy").length;
  const criticalCount = records.filter(r => r.severity.toLowerCase() === "critical" || r.severity.toLowerCase() === "high").length;
  const warningCount = totalCount - healthyCount - criticalCount;

  return (
    <div className="history-container animate-fade-in">
      <div className="history-header">
        <div>
          <h1>Diagnostic Archives</h1>
          <p className="subtitle">Searchable, filterable repository of leaf anomaly scan reports with CSV extraction</p>
        </div>
        
        {records.length > 0 && (
          <div className="history-header-actions">
            <button className="export-csv-btn" onClick={exportToCSV} disabled={filteredRecords.length === 0}>
              <Download size={16} />
              <span>Export CSV</span>
            </button>
            <button className="clear-all-btn" onClick={onClearHistory}>
              <Trash2 size={16} />
              <span>Clear History</span>
            </button>
          </div>
        )}
      </div>

      {/* Database Summary Metrics Bar */}
      {records.length > 0 && (
        <div className="history-metrics-summary-bar animate-slide-up">
          <div className="metrics-label-header">Database Summary Metrics</div>
          <div className="metrics-pills-row">
            <div className="metric-pill-item total">
              <span className="pill-dot"></span>
              <span className="pill-label">Total Scans:</span>
              <span className="pill-val">{totalCount}</span>
            </div>
            <div className="metric-pill-item healthy">
              <span className="pill-dot"></span>
              <span className="pill-label">Healthy:</span>
              <span className="pill-val">{healthyCount}</span>
            </div>
            <div className="metric-pill-item warning">
              <span className="pill-dot"></span>
              <span className="pill-label">Low/Med Alert:</span>
              <span className="pill-val">{warningCount}</span>
            </div>
            <div className="metric-pill-item danger">
              <span className="pill-dot"></span>
              <span className="pill-label">High/Critical:</span>
              <span className="pill-val">{criticalCount}</span>
            </div>
          </div>
        </div>
      )}

      {/* Filter panel */}
      <div className="controls-row animate-slide-up">
        <div className="controls-left-group">
          <span className="controls-subheading">Search Archive Logs</span>
          <div className="search-bar-wrapper">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search crop, disease, scientific name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="controls-right-group">
          <span className="controls-subheading">Filter Selection</span>
          <div className="filters-group-flex">
            {/* Crop Filter Dropdown */}
            <div className="filter-dropdown-wrapper">
              <Filter size={14} className="filter-icon" />
              <select 
                value={selectedCrop} 
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Crops</option>
                {cropFilters.filter(c => c !== "All").map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Severity Filter Dropdown */}
            <div className="filter-dropdown-wrapper">
              <Filter size={14} className="filter-icon" />
              <select 
                value={selectedSeverity} 
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Severities</option>
                {severityFilters.filter(s => s !== "All").map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Records List */}
      <div className="history-list-panel animate-slide-up delay-1">
        <span className="panel-heading-label">Browse Historical Reports</span>
        {records.length === 0 ? (
          <div className="empty-history-state">
            <HelpCircle size={48} className="text-muted" />
            <h3>No Scan Records Yet</h3>
            <p>Upload a leaf photo or try a demo leaf in the **Analyzer** tab to run a diagnosis and automatically generate records.</p>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="empty-history-state">
            <HelpCircle size={48} className="text-muted" />
            <h3>No Records Match Your Filters</h3>
            <p>Try resetting your search query or choosing another crop/severity filter options.</p>
            <button 
              className="reset-filters-btn"
              onClick={() => {
                setSearchQuery("");
                setSelectedCrop("All");
                setSelectedSeverity("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="records-table-wrapper">
            <div className="records-list">
              {filteredRecords.map((record) => {
                const isExpanded = !!expandedRows[record.id];
                const dateObj = new Date(record.timestamp);
                const timeString = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const dateString = dateObj.toLocaleDateString();

                return (
                  <div key={record.id} className={`record-card-wrapper ${isExpanded ? "expanded" : ""}`}>
                    {/* Row Header */}
                    <div className="record-card-header" onClick={() => toggleRow(record.id)}>
                      <div className="record-header-left">
                        <span className="record-crop-emoji">{record.cropEmoji}</span>
                        <div className="record-crop-details">
                          <span className="record-crop-type">
                            {highlightText(record.cropType, searchQuery)}
                          </span>
                          <span className="record-date-stamp">{dateString} • {timeString}</span>
                        </div>
                      </div>

                      <div className="record-header-mid">
                        <span className="record-disease-name">
                          {highlightText(record.diseaseName, searchQuery)}
                        </span>
                        <span className="record-scientific-sub">
                          {highlightText(record.diseaseScientific, searchQuery)}
                        </span>
                      </div>

                      <div className="record-header-right">
                        <span className={`severity-badge ${getSeverityClass(record.severity)}`}>
                          {record.severity}
                        </span>
                        <span className="record-confidence-label">{record.confidence}% Conf.</span>
                        <button 
                          className="row-expand-btn"
                          aria-label={isExpanded ? "Collapse row" : "Expand row"}
                        >
                          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                        <button 
                          className="record-delete-btn" 
                          onClick={(e) => {
                            e.stopPropagation(); // prevent expanding row
                            onDeleteRecord(record.id);
                          }}
                          title="Delete Scan Record"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Panel */}
                    {isExpanded && (
                      <div className="record-expanded-details animate-slide-up">
                        <div className="expanded-info-grid">
                          <div className="expanded-desc-block">
                            <h5>Description</h5>
                            <p>{record.description}</p>
                          </div>
                          
                          <div className="expanded-treatments-block">
                            <h5>Recommended Treatments</h5>
                            <div className="expanded-treatments-list">
                              {record.treatments.map((t, idx) => {
                                const isImmediate = t.urgency.toLowerCase() === "immediate" || t.urgency.toLowerCase() === "within 48h";
                                return (
                                  <div key={idx} className="expanded-treatment-item">
                                    <div className="treatment-item-title-row">
                                      <span className="treatment-item-name">{t.name}</span>
                                      <span className={`urgency-tag ${isImmediate ? "urgent" : "care"}`}>
                                        {t.urgency}
                                      </span>
                                    </div>
                                    <p className="treatment-item-desc">{t.description}</p>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            
            <div className="table-footer-summary">
              Showing {filteredRecords.length} of {records.length} saved diagnoses. All records are saved automatically in your browser&apos;s local storage.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
