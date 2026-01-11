import React, { useState, useEffect } from 'react';

const TenderAppScreensHindi = () => {
  const [activeScreen, setActiveScreen] = useState(0);
  const [voiceWave, setVoiceWave] = useState([0.3, 0.6, 0.4, 0.8, 0.5, 0.7, 0.3]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setVoiceWave(prev => prev.map(() => 0.2 + Math.random() * 0.8));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const screens = [
    { id: 0, name: 'होम' },
    { id: 1, name: 'विवरण' },
    { id: 2, name: 'पुष्टि' },
    { id: 3, name: 'प्रोफाइल' },
    { id: 4, name: 'WhatsApp' }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      padding: '40px 20px',
      fontFamily: "'Noto Sans Devanagari', 'Poppins', 'Segoe UI', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap');
        
        * { box-sizing: border-box; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }
        
        @keyframes ripple {
          0% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(2.5); opacity: 0; }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.5); }
        }
        
        @keyframes checkmark {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        
        .screen-selector:hover {
          background: rgba(255,255,255,0.2) !important;
          transform: scale(1.02);
        }
        
        .screen-selector.active {
          background: rgba(59, 130, 246, 0.4) !important;
          border-color: #3b82f6 !important;
        }
      `}</style>

      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        animation: 'slideUp 0.6s ease-out'
      }}>
        <h1 style={{
          color: '#fff',
          fontSize: '28px',
          fontWeight: '700',
          marginBottom: '8px',
          letterSpacing: '-0.5px'
        }}>
          📋 टेंडरसाथी
        </h1>
        <p style={{
          color: 'rgba(255,255,255,0.6)',
          fontSize: '14px',
          fontWeight: '400'
        }}>
          ठेकेदारों के लिए वॉइस-फर्स्ट सरकारी टेंडर ऐप
        </p>
      </div>

      {/* Screen Selector */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '8px',
        marginBottom: '30px',
        flexWrap: 'wrap'
      }}>
        {screens.map((screen) => (
          <button
            key={screen.id}
            className={`screen-selector ${activeScreen === screen.id ? 'active' : ''}`}
            onClick={() => setActiveScreen(screen.id)}
            style={{
              padding: '8px 16px',
              borderRadius: '25px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: 'inherit'
            }}
          >
            {screen.name}
          </button>
        ))}
      </div>

      {/* Phone Mockup */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        animation: 'float 4s ease-in-out infinite'
      }}>
        <div style={{
          width: '320px',
          height: '680px',
          background: '#1f2937',
          borderRadius: '40px',
          padding: '12px',
          boxShadow: '0 50px 100px rgba(0,0,0,0.5), inset 0 0 0 2px rgba(255,255,255,0.1)',
          animation: 'glow 3s ease-in-out infinite'
        }}>
          {/* Phone Screen */}
          <div style={{
            width: '100%',
            height: '100%',
            background: activeScreen === 4 ? '#111b21' : '#f8fafc',
            borderRadius: '32px',
            overflow: 'hidden',
            position: 'relative'
          }}>
            {/* Status Bar */}
            <div style={{
              height: '44px',
              background: activeScreen === 4 ? '#1f2c34' : '#1e3a5f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 20px',
              color: '#fff',
              fontSize: '12px',
              fontWeight: '500'
            }}>
              <span>9:41</span>
              <div style={{
                width: '80px',
                height: '24px',
                background: '#000',
                borderRadius: '12px'
              }} />
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span style={{ fontSize: '10px' }}>📶</span>
                <span style={{ fontSize: '10px' }}>🔋</span>
              </div>
            </div>

            {/* Screen Content */}
            {activeScreen === 0 && <HomeScreen voiceWave={voiceWave} />}
            {activeScreen === 1 && <TenderDetailsScreen voiceWave={voiceWave} />}
            {activeScreen === 2 && <ApplyConfirmScreen />}
            {activeScreen === 3 && <ProfileScreen />}
            {activeScreen === 4 && <WhatsAppScreen />}
          </div>
        </div>
      </div>

      {/* Screen Description */}
      <div style={{
        textAlign: 'center',
        marginTop: '30px',
        color: 'rgba(255,255,255,0.7)',
        fontSize: '13px',
        maxWidth: '400px',
        margin: '30px auto 0',
        lineHeight: '1.6'
      }}>
        {activeScreen === 0 && "होम स्क्रीन: फुल-कार्ड टेंडर व्यू, वॉइस-फर्स्ट माइक बटन।"}
        {activeScreen === 1 && "टेंडर विवरण: योग्यता, तिथियां और अनुभव की जानकारी।"}
        {activeScreen === 2 && "आवेदन पुष्टि: योग्यता जांच और दस्तावेज़ चेकलिस्ट।"}
        {activeScreen === 3 && "प्रोफाइल: व्यापार विवरण, प्रमाणपत्र और दस्तावेज़।"}
        {activeScreen === 4 && "WhatsApp: दस्तावेज़ अपलोड के लिए चैटबॉट सहायक।"}
      </div>
    </div>
  );
};

// Screen 1: Home - Tenders Tab (Hindi)
const HomeScreen = ({ voiceWave }) => (
  <div style={{ height: 'calc(100% - 44px)', display: 'flex', flexDirection: 'column', background: '#f0f4f8' }}>
    {/* App Header */}
    <div style={{
      background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%)',
      padding: '14px 20px',
      color: '#fff'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>🏛️ टेंडरसाथी</h2>
          <p style={{ margin: '2px 0 0', fontSize: '10px', opacity: 0.8 }}>अपना अगला ठेका खोजें</p>
        </div>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px'
        }}>
          🔔
        </div>
      </div>
    </div>

    {/* Voice Listening Indicator */}
    <div style={{
      background: 'linear-gradient(90deg, #dcfce7 0%, #bbf7d0 100%)',
      padding: '8px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      borderBottom: '1px solid #86efac'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: '2px',
        height: '14px'
      }}>
        {voiceWave.map((h, i) => (
          <div
            key={i}
            style={{
              width: '2px',
              height: `${h * 14}px`,
              background: '#22c55e',
              borderRadius: '2px',
              transition: 'height 0.1s ease'
            }}
          />
        ))}
      </div>
      <span style={{ fontSize: '10px', color: '#166534', fontWeight: '500' }}>
        🎧 टेंडर रीडर चालू है
      </span>
      <span style={{ fontSize: '9px', color: '#166534', marginLeft: 'auto', opacity: 0.7 }}>
        सुन रहा है...
      </span>
    </div>

    {/* Tender Card */}
    <div style={{ flex: 1, padding: '12px', overflowY: 'auto' }}>
      <div style={{
        background: '#fff',
        borderRadius: '14px',
        padding: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        border: '1px solid #e2e8f0'
      }}>
        {/* Tender Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          background: '#dbeafe',
          padding: '4px 10px',
          borderRadius: '16px',
          fontSize: '10px',
          color: '#1e40af',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          🚂 भारतीय रेलवे
        </div>

        {/* Tender Title */}
        <h3 style={{
          margin: '0 0 10px',
          fontSize: '15px',
          fontWeight: '600',
          color: '#1e293b',
          lineHeight: '1.4'
        }}>
          विद्युत उपकरण आपूर्ति ठेका
        </h3>

        {/* Contract Value */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '12px'
        }}>
          <span style={{
            fontSize: '22px',
            fontWeight: '700',
            color: '#059669'
          }}>₹10 करोड़</span>
          <span style={{
            fontSize: '9px',
            color: '#64748b',
            background: '#f1f5f9',
            padding: '3px 6px',
            borderRadius: '4px'
          }}>अनुमानित मूल्य</span>
        </div>

        {/* Details Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
          marginBottom: '14px'
        }}>
          <div style={{
            background: '#f8fafc',
            padding: '10px',
            borderRadius: '8px'
          }}>
            <div style={{ fontSize: '9px', color: '#64748b', marginBottom: '2px' }}>📍 स्थान</div>
            <div style={{ fontSize: '12px', color: '#1e293b', fontWeight: '500' }}>महाराष्ट्र</div>
          </div>
          <div style={{
            background: '#fef3c7',
            padding: '10px',
            borderRadius: '8px'
          }}>
            <div style={{ fontSize: '9px', color: '#92400e', marginBottom: '2px' }}>⏰ अंतिम तिथि</div>
            <div style={{ fontSize: '12px', color: '#92400e', fontWeight: '600' }}>25 मार्च 2026</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={{
            flex: 1,
            padding: '12px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            📖 और बताओ
          </button>
          <button style={{
            flex: 1,
            padding: '12px',
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            ✋ आवेदन करें
          </button>
        </div>

        {/* Voice Hint */}
        <div style={{
          marginTop: '10px',
          textAlign: 'center',
          fontSize: '9px',
          color: '#64748b'
        }}>
          💬 बोलें <strong>"और बताओ"</strong> या <strong>"आवेदन करें"</strong>
        </div>
      </div>

      {/* Pagination Dots */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '6px',
        marginTop: '12px'
      }}>
        <div style={{ width: '18px', height: '5px', background: '#3b82f6', borderRadius: '3px' }} />
        <div style={{ width: '5px', height: '5px', background: '#cbd5e1', borderRadius: '3px' }} />
        <div style={{ width: '5px', height: '5px', background: '#cbd5e1', borderRadius: '3px' }} />
      </div>
    </div>

    {/* Floating Mic Button */}
    <div style={{
      position: 'absolute',
      bottom: '75px',
      right: '16px',
      width: '50px',
      height: '50px',
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 20px rgba(239,68,68,0.4)',
      fontSize: '20px',
      animation: 'pulse 2s infinite'
    }}>
      🎤
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        border: '2px solid rgba(239,68,68,0.5)',
        animation: 'ripple 1.5s infinite'
      }} />
    </div>

    {/* Bottom Navigation */}
    <BottomNav active="tenders" />
  </div>
);

// Screen 2: Tender Details (Hindi) - COMPACT VERSION
const TenderDetailsScreen = ({ voiceWave }) => (
  <div style={{ height: 'calc(100% - 44px)', display: 'flex', flexDirection: 'column', background: '#f0f4f8' }}>
    {/* Header with Back - Compact */}
    <div style={{
      background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%)',
      padding: '10px 16px',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      <span style={{ fontSize: '16px' }}>←</span>
      <div>
        <h2 style={{ margin: 0, fontSize: '13px', fontWeight: '600' }}>टेंडर विवरण</h2>
        <p style={{ margin: '1px 0 0', fontSize: '9px', opacity: 0.8 }}>भारतीय रेलवे</p>
      </div>
      {/* Mini voice indicator in header */}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px' }}>
        <div style={{ display: 'flex', gap: '1px' }}>
          {voiceWave.slice(0, 4).map((h, i) => (
            <div key={i} style={{ width: '2px', height: `${h * 10}px`, background: '#86efac', borderRadius: '1px' }} />
          ))}
        </div>
        <span style={{ fontSize: '8px', opacity: 0.8 }}>🎧</span>
      </div>
    </div>

    {/* Content - Compact */}
    <div style={{ flex: 1, padding: '10px 12px', overflowY: 'auto' }}>
      {/* Title Card - Compact */}
      <div style={{
        background: '#fff',
        borderRadius: '10px',
        padding: '10px 12px',
        marginBottom: '8px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{ fontSize: '9px', color: '#3b82f6', fontWeight: '600', marginBottom: '2px' }}>
            🚂 RLY-MH-2026-4521
          </div>
          <h3 style={{ margin: 0, fontSize: '12px', fontWeight: '600', color: '#1e293b' }}>
            विद्युत उपकरण आपूर्ति ठेका
          </h3>
        </div>
        <div style={{ fontSize: '16px', fontWeight: '700', color: '#059669' }}>
          ₹10 करोड़
        </div>
      </div>

      {/* Combined Sections - More Compact */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
        {/* Eligibility */}
        <div style={{
          background: '#fff',
          borderRadius: '8px',
          padding: '10px',
          borderLeft: '3px solid #3b82f6'
        }}>
          <div style={{ fontSize: '10px', fontWeight: '600', color: '#1e293b', marginBottom: '6px' }}>
            ✅ योग्यता
          </div>
          <div style={{ fontSize: '9px', color: '#475569', lineHeight: '1.6' }}>
            • 3+ वर्ष अनुभव<br/>
            • GST पंजीकृत<br/>
            • टर्नओवर ₹2 Cr+<br/>
            • विद्युत लाइसेंस
          </div>
        </div>

        {/* Important Dates */}
        <div style={{
          background: '#fff',
          borderRadius: '8px',
          padding: '10px',
          borderLeft: '3px solid #f59e0b'
        }}>
          <div style={{ fontSize: '10px', fontWeight: '600', color: '#1e293b', marginBottom: '6px' }}>
            📅 तिथियां
          </div>
          <div style={{ fontSize: '9px', color: '#475569', lineHeight: '1.6' }}>
            प्रकाशित: 10 जन 2026<br/>
            <span style={{ color: '#dc2626', fontWeight: '600' }}>अंतिम: 25 मार्च 2026</span><br/>
            बोली: 28 मार्च 2026
          </div>
        </div>
      </div>

      {/* Experience - Compact */}
      <div style={{
        background: '#fff',
        borderRadius: '8px',
        padding: '10px',
        marginBottom: '8px',
        borderLeft: '3px solid #8b5cf6'
      }}>
        <div style={{ fontSize: '10px', fontWeight: '600', color: '#1e293b', marginBottom: '4px' }}>
          🏆 आवश्यक अनुभव
        </div>
        <p style={{ margin: 0, fontSize: '9px', color: '#475569', lineHeight: '1.5' }}>
          पिछले 5 वर्षों में सरकारी विभागों के साथ 2+ समान ठेके पूर्ण किए हों
        </p>
      </div>

      {/* Voice Prompt - Compact */}
      <div style={{
        background: '#f0f9ff',
        borderRadius: '8px',
        padding: '8px 10px',
        textAlign: 'center',
        border: '1px dashed #93c5fd'
      }}>
        <div style={{ fontSize: '9px', color: '#1e40af' }}>
          💬 बोलें: <strong>"आवेदन करें"</strong> | <strong>"दोहराएं"</strong> | <strong>"अगला"</strong>
        </div>
      </div>
    </div>

    {/* Apply Button - Compact */}
    <div style={{ padding: '8px 12px', background: '#fff', borderTop: '1px solid #e2e8f0' }}>
      <button style={{
        width: '100%',
        padding: '12px',
        background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '13px',
        fontWeight: '600'
      }}>
        ✋ इस टेंडर के लिए आवेदन करें
      </button>
    </div>

    <BottomNav active="tenders" />
  </div>
);

// Screen 3: Apply Confirmation (Hindi) - COMPACT VERSION
const ApplyConfirmScreen = () => (
  <div style={{ height: 'calc(100% - 44px)', display: 'flex', flexDirection: 'column', background: '#f0f4f8' }}>
    {/* Header - Compact */}
    <div style={{
      background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%)',
      padding: '10px 16px',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      <span style={{ fontSize: '16px' }}>←</span>
      <h2 style={{ margin: 0, fontSize: '13px', fontWeight: '600' }}>आवेदन पुष्टि</h2>
    </div>

    {/* Content - Compact */}
    <div style={{ flex: 1, padding: '12px', overflowY: 'auto' }}>
      {/* Success Check - Compact */}
      <div style={{
        textAlign: 'center',
        marginBottom: '12px',
        background: '#fff',
        borderRadius: '12px',
        padding: '14px'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 10px',
          fontSize: '24px'
        }}>
          ✅
        </div>
        <h3 style={{ margin: 0, fontSize: '14px', color: '#166534', fontWeight: '600' }}>
          आप योग्य हैं!
        </h3>
        <p style={{ margin: '4px 0 0', fontSize: '10px', color: '#64748b' }}>
          आपकी प्रोफाइल इस टेंडर से मेल खाती है
        </p>
      </div>

      {/* Tender Summary + Checklist Combined */}
      <div style={{
        background: '#fff',
        borderRadius: '10px',
        padding: '12px',
        marginBottom: '10px'
      }}>
        {/* Tender Mini Summary */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '10px',
          borderBottom: '1px solid #f1f5f9',
          marginBottom: '10px'
        }}>
          <div>
            <div style={{ fontSize: '9px', color: '#3b82f6', fontWeight: '600' }}>🚂 भारतीय रेलवे</div>
            <div style={{ fontSize: '11px', fontWeight: '600', color: '#1e293b' }}>विद्युत उपकरण आपूर्ति</div>
          </div>
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#059669' }}>₹10 करोड़</div>
        </div>

        {/* Checklist - Compact Grid */}
        <div style={{ fontSize: '10px', fontWeight: '600', color: '#1e293b', marginBottom: '8px' }}>
          📋 चेकलिस्ट
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          <CheckItemCompact icon="✅" text="प्रोफाइल पूर्ण" ok />
          <CheckItemCompact icon="✅" text="GST अपलोड" ok />
          <CheckItemCompact icon="✅" text="5 वर्ष अनुभव" ok />
          <CheckItemCompact icon="⚠️" text="42 दस्तावेज़" warning />
        </div>
        <div style={{
          marginTop: '8px',
          padding: '6px 8px',
          background: '#fef3c7',
          borderRadius: '6px',
          fontSize: '9px',
          color: '#92400e',
          textAlign: 'center'
        }}>
          📅 अंतिम तिथि: 25 मार्च 2026
        </div>
      </div>

      {/* Reassurance Message - Compact */}
      <div style={{
        background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
        borderRadius: '10px',
        padding: '10px 12px',
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
        border: '1px solid #bfdbfe'
      }}>
        <span style={{ fontSize: '18px' }}>💡</span>
        <div>
          <div style={{ fontSize: '10px', fontWeight: '600', color: '#1e40af' }}>
            चिंता न करें!
          </div>
          <div style={{ fontSize: '9px', color: '#3b82f6', lineHeight: '1.4' }}>
            हम हर कदम पर मार्गदर्शन करेंगे। प्रगति ऑटो-सेव होती है।
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Actions - Compact */}
    <div style={{ padding: '10px 12px', background: '#fff', borderTop: '1px solid #e2e8f0' }}>
      <button style={{
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '700',
        marginBottom: '6px',
        boxShadow: '0 4px 12px rgba(34,197,94,0.25)'
      }}>
        🚀 आवेदन शुरू करें
      </button>
      <div style={{ textAlign: 'center', fontSize: '9px', color: '#64748b' }}>
        💬 बोलें <strong>"आवेदन शुरू करें"</strong>
      </div>
    </div>

    <BottomNav active="tenders" />
  </div>
);

// Screen 4: Profile Screen (Hindi)
const ProfileScreen = () => (
  <div style={{ height: 'calc(100% - 44px)', display: 'flex', flexDirection: 'column', background: '#f0f4f8' }}>
    {/* Header */}
    <div style={{
      background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%)',
      padding: '10px 16px',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <h2 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>👤 मेरी प्रोफाइल</h2>
      <span style={{ fontSize: '14px' }}>✏️</span>
    </div>

    {/* Content */}
    <div style={{ flex: 1, padding: '12px', overflowY: 'auto' }}>
      {/* Profile Header Card */}
      <div style={{
        background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%)',
        borderRadius: '12px',
        padding: '14px',
        marginBottom: '10px',
        color: '#fff'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px'
          }}>
            🏗️
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>राजेश कुमार कंस्ट्रक्शन</h3>
            <p style={{ margin: '2px 0 0', fontSize: '10px', opacity: 0.8 }}>विद्युत ठेकेदार • मुंबई</p>
          </div>
        </div>
        {/* Completion Bar */}
        <div style={{ marginTop: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', marginBottom: '4px' }}>
            <span>प्रोफाइल पूर्णता</span>
            <span style={{ fontWeight: '600' }}>85%</span>
          </div>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px' }}>
            <div style={{ width: '85%', height: '100%', background: '#22c55e', borderRadius: '3px' }} />
          </div>
        </div>
      </div>

      {/* Business Details */}
      <div style={{
        background: '#fff',
        borderRadius: '10px',
        padding: '12px',
        marginBottom: '8px'
      }}>
        <div style={{ fontSize: '11px', fontWeight: '600', color: '#1e293b', marginBottom: '10px' }}>
          🏢 व्यापार विवरण
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <ProfileField label="GST नंबर" value="27AABCU9603R1ZM" verified />
          <ProfileField label="PAN नंबर" value="AABCU9603R" verified />
          <ProfileField label="स्थापना वर्ष" value="2015" />
          <ProfileField label="कर्मचारी" value="45+" />
        </div>
      </div>

      {/* Certifications */}
      <div style={{
        background: '#fff',
        borderRadius: '10px',
        padding: '12px',
        marginBottom: '8px'
      }}>
        <div style={{ fontSize: '11px', fontWeight: '600', color: '#1e293b', marginBottom: '10px' }}>
          📜 प्रमाणपत्र
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <CertBadge name="विद्युत लाइसेंस" status="verified" expiry="दिसं 2026" />
          <CertBadge name="ISO 9001:2015" status="verified" expiry="मार्च 2027" />
          <CertBadge name="MSME पंजीकरण" status="verified" />
          <CertBadge name="श्रम लाइसेंस" status="pending" />
        </div>
      </div>

      {/* Past Experience */}
      <div style={{
        background: '#fff',
        borderRadius: '10px',
        padding: '12px',
        marginBottom: '8px'
      }}>
        <div style={{ fontSize: '11px', fontWeight: '600', color: '#1e293b', marginBottom: '10px' }}>
          🏆 पिछला अनुभव
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <ExpItem title="महाराष्ट्र PWD - विद्युत कार्य" value="₹4.2 करोड़" year="2024" />
          <ExpItem title="मुंबई मेट्रो - केबलिंग" value="₹2.8 करोड़" year="2023" />
          <ExpItem title="रेलवे - सिग्नल सिस्टम" value="₹1.5 करोड़" year="2022" />
        </div>
      </div>

      {/* Documents */}
      <div style={{
        background: '#fff',
        borderRadius: '10px',
        padding: '12px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ fontSize: '11px', fontWeight: '600', color: '#1e293b' }}>
            📁 दस्तावेज़ (12)
          </div>
          <span style={{ fontSize: '9px', color: '#3b82f6', fontWeight: '500' }}>सभी देखें →</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <DocThumb name="GST" />
          <DocThumb name="PAN" />
          <DocThumb name="लाइसेंस" />
          <DocThumb name="+9" isMore />
        </div>
      </div>
    </div>

    {/* Voice Hint */}
    <div style={{
      padding: '8px 12px',
      background: '#dcfce7',
      borderTop: '1px solid #86efac',
      textAlign: 'center',
      fontSize: '9px',
      color: '#166534'
    }}>
      💡 प्रोफाइल पूर्ण रखने से आवेदन तेज़ होता है
    </div>

    <BottomNav active="profile" />
  </div>
);

// Screen 5: WhatsApp Document Upload Screen
const WhatsAppScreen = () => (
  <div style={{ height: 'calc(100% - 44px)', display: 'flex', flexDirection: 'column', background: '#111b21' }}>
    {/* WhatsApp Header */}
    <div style={{
      background: '#1f2c34',
      padding: '10px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      <span style={{ fontSize: '16px', color: '#aebac1' }}>←</span>
      <div style={{
        width: '36px',
        height: '36px',
        background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px'
      }}>
        🏛️
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#e9edef' }}>टेंडरसाथी सहायक</div>
        <div style={{ fontSize: '10px', color: '#8696a0' }}>ऑनलाइन</div>
      </div>
      <span style={{ fontSize: '16px', color: '#aebac1' }}>📞</span>
      <span style={{ fontSize: '16px', color: '#aebac1' }}>⋮</span>
    </div>

    {/* Chat Area */}
    <div style={{
      flex: 1,
      padding: '10px 12px',
      overflowY: 'auto',
      background: '#0b141a',
      backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23182229\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
    }}>
      {/* Bot Message 1 */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{
          background: '#1f2c34',
          borderRadius: '0 8px 8px 8px',
          padding: '8px 10px',
          maxWidth: '85%',
          display: 'inline-block'
        }}>
          <p style={{ margin: 0, fontSize: '11px', color: '#e9edef', lineHeight: '1.5' }}>
            🙏 नमस्ते! मैं टेंडरसाथी सहायक हूं।
          </p>
          <p style={{ margin: '6px 0 0', fontSize: '11px', color: '#e9edef', lineHeight: '1.5' }}>
            आपके आवेदन के लिए <strong>विद्युत लाइसेंस</strong> की ज़रूरत है। कृपया फोटो भेजें।
          </p>
          <div style={{ fontSize: '9px', color: '#8696a0', textAlign: 'right', marginTop: '4px' }}>9:30 AM</div>
        </div>
      </div>

      {/* User Document Upload */}
      <div style={{ marginBottom: '10px', textAlign: 'right' }}>
        <div style={{
          background: '#005c4b',
          borderRadius: '8px 0 8px 8px',
          padding: '6px',
          maxWidth: '70%',
          display: 'inline-block'
        }}>
          {/* Document Preview */}
          <div style={{
            background: '#072e24',
            borderRadius: '6px',
            padding: '10px',
            marginBottom: '6px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '40px',
                height: '50px',
                background: '#128c7e',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>
                📄
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '11px', color: '#e9edef', fontWeight: '500' }}>विद्युत_लाइसेंस.pdf</div>
                <div style={{ fontSize: '9px', color: '#8696a0', marginTop: '2px' }}>2 पेज • 1.2 MB</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.6)' }}>9:32 AM</span>
            <span style={{ fontSize: '10px', color: '#53bdeb' }}>✓✓</span>
          </div>
        </div>
      </div>

      {/* Bot Processing Message */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{
          background: '#1f2c34',
          borderRadius: '0 8px 8px 8px',
          padding: '8px 10px',
          maxWidth: '85%',
          display: 'inline-block'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              background: '#22c55e',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              animation: 'checkmark 0.5s ease'
            }}>
              ✓
            </div>
            <span style={{ fontSize: '11px', color: '#e9edef' }}>दस्तावेज़ प्राप्त हुआ!</span>
          </div>
          <div style={{ fontSize: '9px', color: '#8696a0', textAlign: 'right', marginTop: '4px' }}>9:32 AM</div>
        </div>
      </div>

      {/* Bot Verification Result */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{
          background: '#1f2c34',
          borderRadius: '0 8px 8px 8px',
          padding: '10px',
          maxWidth: '90%',
          display: 'inline-block'
        }}>
          <div style={{
            background: '#072e24',
            borderRadius: '8px',
            padding: '10px',
            marginBottom: '8px'
          }}>
            <div style={{ fontSize: '10px', color: '#22c55e', fontWeight: '600', marginBottom: '8px' }}>
              ✅ दस्तावेज़ सत्यापित
            </div>
            <div style={{ fontSize: '9px', color: '#e9edef', lineHeight: '1.6' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#8696a0' }}>लाइसेंस नंबर:</span>
                <span>MH/EL/2024/45678</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#8696a0' }}>वैध तक:</span>
                <span>31 दिसंबर 2026</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#8696a0' }}>श्रेणी:</span>
                <span>Class-A विद्युत</span>
              </div>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '11px', color: '#e9edef', lineHeight: '1.5' }}>
            🎉 बहुत बढ़िया! आपका विद्युत लाइसेंस प्रोफाइल में जोड़ दिया गया है।
          </p>
          <p style={{ margin: '6px 0 0', fontSize: '11px', color: '#e9edef' }}>
            अगला दस्तावेज़: <strong>GST प्रमाणपत्र</strong>
          </p>
          <div style={{ fontSize: '9px', color: '#8696a0', textAlign: 'right', marginTop: '4px' }}>9:33 AM</div>
        </div>
      </div>
    </div>

    {/* WhatsApp Input Area */}
    <div style={{
      background: '#1f2c34',
      padding: '8px 10px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>
      <span style={{ fontSize: '18px' }}>😊</span>
      <span style={{ fontSize: '18px' }}>📎</span>
      <div style={{
        flex: 1,
        background: '#2a3942',
        borderRadius: '20px',
        padding: '8px 14px',
        fontSize: '11px',
        color: '#8696a0'
      }}>
        संदेश लिखें...
      </div>
      <div style={{
        width: '36px',
        height: '36px',
        background: '#00a884',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px'
      }}>
        🎤
      </div>
    </div>
  </div>
);

// Helper Components
const CheckItemCompact = ({ icon, text, ok, warning }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 8px',
    background: warning ? '#fef3c7' : ok ? '#dcfce7' : '#f8fafc',
    borderRadius: '6px'
  }}>
    <span style={{ fontSize: '12px' }}>{icon}</span>
    <span style={{
      fontSize: '9px',
      color: warning ? '#92400e' : ok ? '#166534' : '#475569',
      fontWeight: '500'
    }}>
      {text}
    </span>
  </div>
);

const ProfileField = ({ label, value, verified }) => (
  <div style={{
    background: '#f8fafc',
    padding: '8px',
    borderRadius: '6px'
  }}>
    <div style={{ fontSize: '8px', color: '#64748b', marginBottom: '2px' }}>{label}</div>
    <div style={{ fontSize: '10px', color: '#1e293b', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}>
      {value}
      {verified && <span style={{ fontSize: '10px', color: '#22c55e' }}>✓</span>}
    </div>
  </div>
);

const CertBadge = ({ name, status, expiry }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px',
    background: status === 'verified' ? '#dcfce7' : '#fef3c7',
    borderRadius: '6px'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <span style={{ fontSize: '12px' }}>{status === 'verified' ? '✅' : '⏳'}</span>
      <span style={{ fontSize: '10px', color: '#1e293b', fontWeight: '500' }}>{name}</span>
    </div>
    {expiry && <span style={{ fontSize: '8px', color: '#64748b' }}>{expiry}</span>}
  </div>
);

const ExpItem = ({ title, value, year }) => (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px',
    background: '#f8fafc',
    borderRadius: '6px'
  }}>
    <div>
      <div style={{ fontSize: '10px', color: '#1e293b', fontWeight: '500' }}>{title}</div>
      <div style={{ fontSize: '8px', color: '#64748b', marginTop: '2px' }}>{year}</div>
    </div>
    <div style={{ fontSize: '11px', color: '#059669', fontWeight: '600' }}>{value}</div>
  </div>
);

const DocThumb = ({ name, isMore }) => (
  <div style={{
    width: '50px',
    height: '50px',
    background: isMore ? '#3b82f6' : '#e2e8f0',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column'
  }}>
    {isMore ? (
      <span style={{ fontSize: '12px', color: '#fff', fontWeight: '600' }}>{name}</span>
    ) : (
      <>
        <span style={{ fontSize: '16px' }}>📄</span>
        <span style={{ fontSize: '7px', color: '#64748b', marginTop: '2px' }}>{name}</span>
      </>
    )}
  </div>
);

// Bottom Navigation Component (Hindi)
const BottomNav = ({ active }) => (
  <div style={{
    height: '54px',
    background: '#fff',
    borderTop: '1px solid #e2e8f0',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: '4px'
  }}>
    <NavItem icon="📋" label="टेंडर" active={active === 'tenders'} />
    <NavItem icon="📝" label="आवेदन" active={active === 'applications'} />
    <NavItem icon="👤" label="प्रोफाइल" active={active === 'profile'} />
  </div>
);

const NavItem = ({ icon, label, active }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
    opacity: active ? 1 : 0.5
  }}>
    <span style={{ fontSize: '18px' }}>{icon}</span>
    <span style={{
      fontSize: '9px',
      color: active ? '#3b82f6' : '#64748b',
      fontWeight: active ? '600' : '400'
    }}>
      {label}
    </span>
    {active && (
      <div style={{
        width: '4px',
        height: '4px',
        background: '#3b82f6',
        borderRadius: '50%',
        marginTop: '-1px'
      }} />
    )}
  </div>
);

export default TenderAppScreensHindi;
