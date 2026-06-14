import { useState } from "react";
import { Search, Info, Droplet, Sun, Layers, ShieldCheck, CheckCircle } from "lucide-react";
import { cropGuides, cropCalendars } from "../data/cropData";

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Crop theme classes mapping
const CROP_THEMES: Record<string, string> = {
  tomato: "crop-theme-tomato",
  potato: "crop-theme-potato",
  corn: "crop-theme-corn",
  grape: "crop-theme-grape",
  apple: "crop-theme-apple",
  wheat: "crop-theme-wheat",
  pepper: "crop-theme-pepper",
  lettuce: "crop-theme-lettuce"
};

export default function Calendar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCropId, setSelectedCropId] = useState("tomato");
  const [specialFilter, setSpecialFilter] = useState("All"); // "All", "SpringSow", "AutumnHarvest", "LowWater"

  // Filter categories
  const categories = ["All", "Vegetable", "Root Crop", "Leafy Green", "Grain", "Fruit Tree", "Fruit Vine"];

  // Filter calendars based on search, category and special filters
  const filteredCalendars = cropCalendars.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || crop.category === activeCategory;
    
    let matchesSpecial = true;
    if (specialFilter === "SpringSow") {
      // Spring months: Mar, Apr, May (indices 2, 3, 4)
      matchesSpecial = crop.phases.some(p => p.type === "sow" && p.months.some(m => [2, 3, 4].includes(m)));
    } else if (specialFilter === "AutumnHarvest") {
      // Autumn months: Sep, Oct, Nov (indices 8, 9, 10)
      matchesSpecial = crop.phases.some(p => p.type === "harvest" && p.months.some(m => [8, 9, 10].includes(m)));
    } else if (specialFilter === "LowWater") {
      matchesSpecial = crop.waterNeeds.toLowerCase() === "low";
    }

    return matchesSearch && matchesCategory && matchesSpecial;
  });

  const getPhaseClass = (type: string) => {
    switch (type) {
      case "sow":
        return "phase-sow";
      case "grow":
        return "phase-grow";
      case "harvest":
        return "phase-harvest";
      case "prune":
        return "phase-prune";
      default:
        return "phase-dormant";
    }
  };

  // Find detailed guide for the selected crop
  const activeGuide = cropGuides.find((g) => g.id === selectedCropId);
  const activeCalendar = cropCalendars.find((c) => c.id === selectedCropId);

  return (
    <div className="calendar-container">
      <div className="calendar-header animate-fade-in">
        <h1>Crop Cultivation Calendar</h1>
        <p className="subtitle">Agricultural timelines, plant development phases, and organic cultivation guidelines</p>
      </div>

      {/* Filter and Search controls */}
      <div className="controls-row animate-slide-up">
        <div className="controls-left-group">
          <span className="controls-subheading">Search Cultivar Database</span>
          <div className="search-bar-wrapper">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search crops..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="controls-right-group">
          <span className="controls-subheading">Filter Crop Categories</span>
          <div className="category-scroll">
            {categories.map((cat) => (
              <button 
                key={cat} 
                className={`category-btn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Seasonal Special Filters */}
      <div className="seasonal-filters-row animate-slide-up delay-1">
        <span className="seasonal-label">Timeline Presets:</span>
        <div className="seasonal-chips">
          <button 
            className={`seasonal-chip ${specialFilter === "All" ? "active" : ""}`}
            onClick={() => setSpecialFilter("All")}
          >
            Show All Crops
          </button>
          <button 
            className={`seasonal-chip ${specialFilter === "SpringSow" ? "active" : ""}`}
            onClick={() => setSpecialFilter("SpringSow")}
          >
            🌱 Spring Sowing Window
          </button>
          <button 
            className={`seasonal-chip ${specialFilter === "AutumnHarvest" ? "active" : ""}`}
            onClick={() => setSpecialFilter("AutumnHarvest")}
          >
            🍂 Autumn Harvesting Window
          </button>
          <button 
            className={`seasonal-chip ${specialFilter === "LowWater" ? "active" : ""}`}
            onClick={() => setSpecialFilter("LowWater")}
          >
            💧 Drought-Resistant Crops
          </button>
        </div>
      </div>

      <div className="calendar-content-grid animate-slide-up delay-1">
        {/* Left column: Crop list & monthly tracks */}
        <div className="crops-calendar-panel">
          <span className="panel-heading-label">Botanical Growth Trackers</span>
          {filteredCalendars.length === 0 ? (
            <p className="no-results">No crops match your selected filter options.</p>
          ) : (
            <div className="calendar-tracks-list">
              {filteredCalendars.map((crop) => (
                <div 
                  key={crop.id} 
                  className={`crop-track-card cursor-pointer ${selectedCropId === crop.id ? "selected" : ""} ${CROP_THEMES[crop.id] || ""}`}
                  onClick={() => setSelectedCropId(crop.id)}
                >
                  <div className="crop-track-info">
                    <div className="crop-title-flex">
                      <span className="crop-emoji-small">{crop.emoji}</span>
                      <span className="crop-name-small">{crop.name}</span>
                    </div>
                    <span className="crop-cat-label">{crop.category}</span>
                  </div>

                  {/* 12-Month grid bar */}
                  <div className="month-grid-bar">
                    {MONTHS_SHORT.map((month, idx) => {
                      const activePhase = crop.phases.find(p => p.months.includes(idx));
                      
                      return (
                        <div 
                          key={idx} 
                          className={`month-cell ${activePhase ? getPhaseClass(activePhase.type) : ""}`}
                          title={`${month}: ${activePhase ? (activePhase.label || activePhase.type) : "Off season"}`}
                        >
                          <span className="cell-month-text">{month[0]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Legend indicator */}
          <div className="calendar-legend">
            <span className="legend-title">Phases Legend:</span>
            <div className="legend-items">
              <div className="legend-item"><span className="legend-dot sow"></span><span>Sow / Plant</span></div>
              <div className="legend-item"><span className="legend-dot grow"></span><span>Active Grow</span></div>
              <div className="legend-item"><span className="legend-dot harvest"></span><span>Harvest</span></div>
              <div className="legend-item"><span className="legend-dot prune"></span><span>Prune / Care</span></div>
              <div className="legend-item"><span className="legend-dot dormant"></span><span>Dormant</span></div>
            </div>
          </div>
        </div>

        {/* Right column: Selected Crop Guide Detail Card */}
        <div className="guide-details-panel">
          <span className="panel-heading-label">Detailed Sowing & Care Guide</span>
          {activeGuide && activeCalendar ? (
            <div className={`guide-card animate-fade-in ${CROP_THEMES[activeCalendar.id] || ""}`}>
              <div className="guide-header">
                <span className="guide-emoji">{activeCalendar.emoji}</span>
                <div>
                  <h3>{activeCalendar.name} Cultivation Guide</h3>
                  <span className="guide-category">{activeCalendar.category} • Temp: {activeCalendar.temp}</span>
                </div>
              </div>

              <p className="guide-notes">{activeCalendar.notes}</p>

              {/* Requirements Grid */}
              <div className="guide-reqs-grid">
                <div className="req-item">
                  <Droplet size={16} className="text-blue" />
                  <div>
                    <span className="req-label">Water Target</span>
                    <span className="req-value">{activeGuide.waterNeeds}</span>
                  </div>
                </div>
                <div className="req-item">
                  <Sun size={16} className="text-orange" />
                  <div>
                    <span className="req-label">Sunlight exposure</span>
                    <span className="req-value">{activeGuide.sunNeeds}</span>
                  </div>
                </div>
                <div className="req-item">
                  <Layers size={16} className="text-purple" />
                  <div>
                    <span className="req-label">Target pH Range</span>
                    <span className="req-value">{activeGuide.soilPH}</span>
                  </div>
                </div>
                <div className="req-item">
                  <Info size={16} className="text-cyan" />
                  <div>
                    <span className="req-label">Germination Days</span>
                    <span className="req-value">{activeGuide.growingDays} Days</span>
                  </div>
                </div>
              </div>

              {/* Custom Growth Steps Timeline */}
              <div className="growth-steps-timeline-section">
                <h4>Cultivation Stage Milestones</h4>
                <div className="growth-timeline-steps">
                  {activeCalendar.phases.map((phase, idx) => {
                    const monthsText = phase.months.map(m => MONTHS_SHORT[m]).join(", ");
                    return (
                      <div key={idx} className={`growth-step-node ${getPhaseClass(phase.type)}`}>
                        <div className="growth-step-icon">
                          <CheckCircle size={14} />
                        </div>
                        <div className="growth-step-content">
                          <div className="growth-step-header">
                            <span className="growth-step-type">{phase.label || phase.type}</span>
                            <span className="growth-step-months">{monthsText}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Monthly tips timeline */}
              <div className="crop-tips-section">
                <h4>Seasonal Action Tips</h4>
                <div className="tips-timeline">
                  {activeCalendar.tips.map((tipItem, idx) => (
                    <div key={idx} className="timeline-tip-item">
                      <div className="tip-month-badge">{MONTHS_SHORT[tipItem.month]}</div>
                      <p className="tip-text">{tipItem.tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prevention Tips */}
              <div className="prevention-section">
                <h4>Organic Disease Prevention</h4>
                <ul className="prevention-tips-list">
                  {activeGuide.preventionTips.map((tip, idx) => (
                    <li key={idx} className="prevention-tip-bullet">
                      <ShieldCheck size={16} className="text-green shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Harvest Tip */}
              <div className="harvest-tip-block">
                <h4>🌾 Harvesting Standard</h4>
                <p>{activeGuide.harvestTip}</p>
              </div>
            </div>
          ) : (
            <div className="empty-guide-state">
              <Info size={40} className="text-muted" />
              <h3>Select a crop to view detailed guides</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
