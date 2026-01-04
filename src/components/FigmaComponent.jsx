import React, { useState } from 'react';
import '../CSS/FigmaComponent.css';

export default function FigmaComponent() {
  // State for left column buttons
  const [leftButtons] = useState([
    { id: 1, label: 'Done' },
    { id: 2, label: 'Done' },
    { id: 3, label: 'Done' }
  ]);

  // State for middle column checkboxes
  const [middleCheckboxes, setMiddleCheckboxes] = useState([
    { id: 1, checked: false },
    { id: 2, checked: false },
    { id: 3, checked: true },
    { id: 4, checked: true },
    { id: 5, checked: true },
    { id: 6, checked: true },
    { id: 7, checked: false },
    { id: 8, checked: true },
    { id: 9, checked: false }
  ]);

  // State for right column - tracks which pages are selected
  const [rightCheckboxes, setRightCheckboxes] = useState({});

  // Dropdown state for "All pages"
  const [isAllPagesOpen, setIsAllPagesOpen] = useState(false);

  // Get the checked pages from middle column to show in right column
  const getCheckedPages = () => {
    return middleCheckboxes
      .map((checkbox, index) => ({
        id: checkbox.id,
        name: `Page ${index + 1}`,
        checked: checkbox.checked
      }))
      .filter(page => page.checked);
  };

  const toggleMiddleCheckbox = (id) => {
    setMiddleCheckboxes(prev =>
      prev.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const toggleRightCheckbox = (pageId) => {
    setRightCheckboxes(prev => ({
      ...prev,
      [pageId]: !prev[pageId]
    }));
  };

  const checkedPages = getCheckedPages();

  return (
    <div className="figma-container">
      <div className="columns-wrapper">
        {/* Left Column - Button */}
        <div className="column left-column">
          <div className="column-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 14L8 2M8 2L3 7M8 2L13 7" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="header-text">Button</span>
          </div>
          
          <div className="button-container">
            {leftButtons.map(button => (
              <button key={button.id} className="yellow-button">
                {button.label}
              </button>
            ))}
          </div>
        </div>

        {/* Middle Column - Page */}
        <div className="column middle-column">
          <div className="column-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 14L8 2M8 2L3 7M8 2L13 7" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="header-text">Page</span>
          </div>

          <div className="column-header secondary-header">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="header-text">Home</span>
          </div>
          
          <div className="checkbox-container">
            {middleCheckboxes.map(checkbox => (
              <div
                key={checkbox.id}
                className="checkbox-row"
                onClick={() => toggleMiddleCheckbox(checkbox.id)}
              >
                <span className="checkbox-label">All pages</span>
                <div className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    checked={checkbox.checked}
                    onChange={() => {}}
                    className="custom-checkbox"
                  />
                  {checkbox.checked && (
                    <svg className="checkmark" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M5 10L8.5 13.5L15 7"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Home */}
        <div className="column right-column">
          <div className="card">
            <div className="card-header">
              <span className="frame-text">Frame 8445891</span>
            </div>
            
            <div className="card-content">
              {/* All pages dropdown */}
              <div className="all-pages-dropdown">
                <div
                  className="checkbox-row all-pages-row"
                  onClick={() => setIsAllPagesOpen(!isAllPagesOpen)}
                >
                  <span className="checkbox-label-dark">All pages</span>
                  <div className="dropdown-arrow-wrapper">
                    <svg 
                      className={`dropdown-arrow-right ${isAllPagesOpen ? 'open' : ''}`}
                      width="16" 
                      height="16" 
                      viewBox="0 0 16 16" 
                      fill="none"
                    >
                      <path 
                        d="M4 6L8 10L12 6" 
                        stroke="#6B7280" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* Show checked pages from middle column when dropdown is open */}
                {isAllPagesOpen && (
                  <div className="pages-list">
                    {checkedPages.map((page) => (
                      <div
                        key={page.id}
                        className="checkbox-row page-row"
                        onClick={() => toggleRightCheckbox(page.id)}
                      >
                        <span className="checkbox-label-dark">{page.name}</span>
                        <div className="checkbox-wrapper">
                          <input
                            type="checkbox"
                            checked={rightCheckboxes[page.id] || false}
                            onChange={() => {}}
                            className="custom-checkbox unchecked"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button className="yellow-button done-button">
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}