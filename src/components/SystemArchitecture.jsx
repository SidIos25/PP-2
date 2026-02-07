export default function SystemArchitecture() {
  return (
    <section className="system-architecture">
      <div className="container">
        <h2 className="section-title">How Our System Works</h2>
        <div className="architecture-diagram">
          {/* Input Methods */}
          <div className="architecture-row input-methods">
            <h3 className="architecture-section-title">Input Methods</h3>
            <div className="architecture-boxes">
              <div className="arch-box arch-input">
                <span className="arch-icon">🎤</span>
                <div>
                  <strong>Speech</strong>
                  <small>Voice users</small>
                </div>
              </div>
              <div className="arch-box arch-input">
                <span className="arch-icon">📝</span>
                <div>
                  <strong>Text</strong>
                  <small>Speech impaired</small>
                </div>
              </div>
              <div className="arch-box arch-input">
                <span className="arch-icon">👋</span>
                <div>
                  <strong>Gestures</strong>
                  <small>Hearing/speech impaired</small>
                </div>
              </div>
            </div>
          </div>

          <div className="architecture-arrows">
            <div className="arrow-down"></div>
            <div className="arrow-down"></div>
            <div className="arrow-down"></div>
          </div>

          {/* Processing Engine */}
          <div className="architecture-row processing-engine">
            <h3 className="architecture-section-title">Processing Engine</h3>
            <div className="architecture-boxes">
              <div className="arch-box arch-process">
                <span className="arch-icon">🗣️</span>
                <div>
                  <strong>Speech Recognition</strong>
                  <small>Voice → Text/Sign</small>
                </div>
              </div>
              <div className="arch-box arch-process">
                <span className="arch-icon">🔄</span>
                <div>
                  <strong>Text Conversion</strong>
                  <small>Text → Voice/Sign</small>
                </div>
              </div>
              <div className="arch-box arch-process">
                <span className="arch-icon">👁️</span>
                <div>
                  <strong>Gesture Recognition</strong>
                  <small>Sign → Text/Voice</small>
                </div>
              </div>
            </div>
          </div>

          <div className="architecture-arrows">
            <div className="arrow-down"></div>
            <div className="arrow-down"></div>
            <div className="arrow-down"></div>
          </div>

          {/* Translation */}
          <div className="architecture-row translation">
            <div className="arch-box arch-translate">
              <span className="arch-icon">🌐</span>
              <div>
                <strong>Multilingual Translation</strong>
                <small>Telugu + global</small>
              </div>
            </div>
          </div>

          <div className="architecture-arrows">
            <div className="arrow-down"></div>
          </div>

          {/* Output Methods */}
          <div className="architecture-row output-methods">
            <h3 className="architecture-section-title">Output Methods</h3>
            <div className="architecture-boxes">
              <div className="arch-box arch-output">
                <span className="arch-icon">🔊</span>
                <strong>Voice</strong>
              </div>
              <div className="arch-box arch-output">
                <span className="arch-icon">📄</span>
                <strong>Text</strong>
              </div>
              <div className="arch-box arch-output">
                <span className="arch-icon">👥</span>
                <strong>Animated Sign</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
