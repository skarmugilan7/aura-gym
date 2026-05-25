/* ==========================================================================
   AURA FITNESS - PROGRAMMATIC SYSTEM ENGINE (app.js)
   Handling Advanced Biomechanical Simulators, Audio Synths, Spec Overlays,
   Rupee Membership Calculators, and Multiphase Modal Sequences.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     1. PRELOADER COUNTDOWN & FADE
     ========================================================================== */
  const preloader = document.getElementById('preloader');
  const progressBar = document.querySelector('.preloader-progress-bar');
  const preloaderStatus = document.querySelector('.preloader-status');
  
  const statusMessages = [
    "IGNITING PERFORMANCE...",
    "SYNCING BIOMETRICS...",
    "CALIBRATING GEAR SHIFT...",
    "CHARGING NEON ARRAYS...",
    "SYSTEMS STANDBY..."
  ];
  
  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      
      setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
          preloader.style.visibility = 'hidden';
        }, 600);
      }, 500);
    }
    
    progressBar.style.width = `${progress}%`;
    
    // Cycle messages
    const msgIndex = Math.floor((progress / 100) * statusMessages.length);
    if (statusMessages[msgIndex]) {
      preloaderStatus.textContent = statusMessages[msgIndex];
    }
  }, 80);


  /* ==========================================================================
     2. STICKY NAVBAR & MOBILE MENU
     ========================================================================== */
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  const hamburger = document.querySelector('.hamburger-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link');

  const toggleMobileMenu = () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
  };

  hamburger.addEventListener('click', toggleMobileMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });


  /* ==========================================================================
     3. SELF-CONTAINED WEB AUDIO API SYNTHESIZER (CYBERPUNK DRONE)
     ========================================================================== */
  const audioToggle = document.getElementById('audio-toggle');
  let audioCtx = null;
  let synthDrone = null;
  let synthOscillator = null;
  let synthFilter = null;
  let synthGain = null;
  let arpInterval = null;
  let isPlaying = false;

  const initAudio = () => {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create base low-pass filter
    synthFilter = audioCtx.createBiquadFilter();
    synthFilter.type = 'lowpass';
    synthFilter.frequency.setValueAtTime(140, audioCtx.currentTime);
    synthFilter.Q.setValueAtTime(5, audioCtx.currentTime);

    // Create main volume control
    synthGain = audioCtx.createGain();
    synthGain.gain.setValueAtTime(0.0, audioCtx.currentTime); // start silent

    // Drone Oscillator (cyberpunk heavy bass)
    synthDrone = audioCtx.createOscillator();
    synthDrone.type = 'sawtooth';
    synthDrone.frequency.setValueAtTime(55, audioCtx.currentTime); // Low A

    // Arpeggiator Oscillator (pulsing tech background)
    synthOscillator = audioCtx.createOscillator();
    synthOscillator.type = 'triangle';
    synthOscillator.frequency.setValueAtTime(110, audioCtx.currentTime); // Mid A

    // Routing
    synthDrone.connect(synthFilter);
    synthOscillator.connect(synthFilter);
    synthFilter.connect(synthGain);
    synthGain.connect(audioCtx.destination);

    // Start Oscillators
    synthDrone.start(0);
    synthOscillator.start(0);
    
    // Arpeggiator loop - pulsing high/low octaves
    const scale = [110, 130.81, 164.81, 196.00]; // Am Pentatonic base frequencies
    let noteIndex = 0;
    arpInterval = setInterval(() => {
      if (isPlaying && audioCtx) {
        const time = audioCtx.currentTime;
        // Pulse note frequency
        synthOscillator.frequency.setValueAtTime(scale[noteIndex], time);
        // Pulse filter frequency dynamically to create 'wobble'
        synthFilter.frequency.setValueAtTime(140 + Math.sin(time * 5) * 50, time);
        
        noteIndex = (noteIndex + 1) % scale.length;
      }
    }, 280);
  };

  const startSynth = () => {
    if (!audioCtx) initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    // Fade in
    synthGain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + 1.5);
    
    isPlaying = true;
    audioToggle.classList.add('active');
    audioToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i> SOUND ON';
  };

  const stopSynth = () => {
    if (audioCtx && synthGain) {
      // Fade out
      synthGain.gain.linearRampToValueAtTime(0.0, audioCtx.currentTime + 0.5);
      setTimeout(() => {
        if (!isPlaying && audioCtx && audioCtx.state !== 'suspended') {
          audioCtx.suspend();
        }
      }, 600);
    }
    
    isPlaying = false;
    audioToggle.classList.remove('active');
    audioToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> SOUND OFF';
  };

  audioToggle.addEventListener('click', () => {
    if (isPlaying) {
      stopSynth();
    } else {
      startSynth();
    }
  });


  /* ==========================================================================
     4. BICEP CURL STRENGTH TRAINER SIMULATOR
     ========================================================================== */
  const bicepSegmentBtns = document.querySelectorAll('#sim-bicep-ctrls .btn-seg');
  const btnLiftDumbbell = document.getElementById('btn-lift-dumbbell');
  const forearmGroup = document.querySelector('.forearm-group');
  const musclePath = document.querySelector('.sim-muscle-path');
  
  // Telemetry items
  const repsDoneVal = document.getElementById('reps-done-val');
  const totalLiftedVal = document.getElementById('total-lifted-val');
  const powerScoreVal = document.getElementById('power-score-val');
  
  let currentLoad = 25; // Default load in KG
  let repsCompleted = 0;
  let isLifting = false;
  let liftStartTime = 0;

  // Segment load buttons
  bicepSegmentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      bicepSegmentBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLoad = parseInt(btn.dataset.load);
    });
  });

  // Action curling mechanism
  btnLiftDumbbell.addEventListener('click', () => {
    if (isLifting) return;
    
    isLifting = true;
    liftStartTime = Date.now();
    btnLiftDumbbell.disabled = true;
    btnLiftDumbbell.style.opacity = '0.7';
    btnLiftDumbbell.textContent = "CURLING...";
    
    // Trigger arm flex css animations
    forearmGroup.classList.add('curling');
    musclePath.classList.add('active');
    
    // Flex morphing path swell: modify the biceps SVG path coordinates dynamically
    // Neutral path: "M90 70 Q105 100 90 130"
    // Flexed/Swollen path: "M90 70 Q125 100 90 130"
    musclePath.setAttribute('d', 'M90 70 Q125 100 90 130');
    
    // Return cycle
    setTimeout(() => {
      forearmGroup.classList.remove('curling');
      musclePath.classList.remove('active');
      musclePath.setAttribute('d', 'M90 70 Q108 100 90 130'); // slight resting curve
      
      setTimeout(() => {
        // Complete curl logic
        repsCompleted++;
        repsDoneVal.textContent = repsCompleted;
        
        const totalLifted = repsCompleted * currentLoad;
        totalLiftedVal.textContent = `${totalLifted.toLocaleString()} KG`;
        
        // Power calculation (force x speed)
        const liftDurationMs = Date.now() - liftStartTime;
        const speedMultiplier = 1000 / liftDurationMs; // faster lift = higher multiplier
        const powerScore = Math.round(currentLoad * speedMultiplier * 7.5);
        powerScoreVal.textContent = powerScore;
        
        isLifting = false;
        btnLiftDumbbell.disabled = false;
        btnLiftDumbbell.style.opacity = '1';
        btnLiftDumbbell.textContent = "LIFT DUMBBELL";
      }, 400);
    }, 600);
  });


  /* ==========================================================================
     5. BIO-TREADMILL SPEED ZONE SIMULATOR
     ========================================================================== */
  const treadmillSegmentBtns = document.querySelectorAll('#sim-treadmill-ctrls .btn-seg');
  const simRunnerG = document.querySelector('.sim-runner-g');
  const treadmillSimulator = document.getElementById('simulator'); // container to apply vars
  
  // Data displays
  const curSpeedVal = document.getElementById('cur-speed-val');
  const curCaloriesVal = document.getElementById('cur-calories-val');
  const curPaceVal = document.getElementById('cur-pace-val');

  // Gait Physics Settings Maps
  const gaitSettings = {
    walk: {
      duration: '1.35s',
      hipSwing: '14deg',
      kneeFlex: '18deg',
      shoulderSwing: '10deg',
      bodyLean: '3deg',
      speedText: '4.0 KM/H',
      calText: '5.2',
      paceText: 'RECOVERY WALK'
    },
    jog: {
      duration: '0.85s',
      hipSwing: '26deg',
      kneeFlex: '35deg',
      shoulderSwing: '22deg',
      bodyLean: '7deg',
      speedText: '8.0 KM/H',
      calText: '10.8',
      paceText: 'AEROBIC JOG'
    },
    run: {
      duration: '0.58s',
      hipSwing: '38deg',
      kneeFlex: '52deg',
      shoulderSwing: '34deg',
      bodyLean: '11deg',
      speedText: '12.0 KM/H',
      calText: '16.5',
      paceText: 'LACTATE THRESHOLD'
    },
    sprint: {
      duration: '0.36s',
      hipSwing: '48deg',
      kneeFlex: '66deg',
      shoulderSwing: '46deg',
      bodyLean: '16deg',
      speedText: '18.0 KM/H',
      calText: '24.0',
      paceText: 'ANAEROBIC SPRINT!'
    }
  };

  treadmillSegmentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      treadmillSegmentBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const paceType = btn.dataset.pace; // walk, jog, run, sprint
      const settings = gaitSettings[paceType];
      
      if (settings) {
        // Set document custom variables programmatically inside simulator
        treadmillSimulator.style.setProperty('--run-duration', settings.duration);
        treadmillSimulator.style.setProperty('--hip-swing', settings.hipSwing);
        treadmillSimulator.style.setProperty('--knee-flex', settings.kneeFlex);
        treadmillSimulator.style.setProperty('--shoulder-swing', settings.shoulderSwing);
        treadmillSimulator.style.setProperty('--body-lean', settings.bodyLean);
        
        // Update telemetry screens
        curSpeedVal.textContent = settings.speedText;
        curCaloriesVal.textContent = settings.calText;
        curPaceVal.textContent = settings.paceText;
        
        // Pulse telemetry outputs dynamically on transition
        [curSpeedVal, curCaloriesVal, curPaceVal].forEach(val => {
          val.style.color = 'var(--neon-volt)';
          val.style.textShadow = '0 0 10px rgba(209,254,3,0.8)';
          setTimeout(() => {
            val.style.color = '';
            val.style.textShadow = '';
          }, 300);
        });
      }
    });
  });


  /* ==========================================================================
     6. BIOMETRIC HUB TELEMETRY SIMULATOR
     ========================================================================== */
  const ecgPath = document.querySelector('.ecg-line');
  const feedBox = document.querySelector('.feed-box');
  let ecgIndex = 0;
  
  // Custom scrolling path renderer
  const generateECGPath = () => {
    // Generate complex ECG pulse pattern sequence (P-Q-R-S-T wave blocks)
    let path = "M 0 45 ";
    const width = 280;
    const baseLine = 45;
    
    // Simulate heart cycle drawing waves
    for (let x = 0; x <= width; x += 5) {
      let y = baseLine;
      let wavePhase = (x + ecgIndex) % 70;
      
      if (wavePhase === 20) y = baseLine - 3;      // P wave
      else if (wavePhase === 25) y = baseLine + 5; // Q valley
      else if (wavePhase === 28) y = baseLine - 35; // R Peak (Aggressive spike)
      else if (wavePhase === 32) y = baseLine + 12; // S Valley
      else if (wavePhase === 42) y = baseLine - 8;  // T Wave
      
      // Add slight organic biometric noise
      if (wavePhase > 45 || wavePhase < 18) {
        y += Math.sin(x * 0.4) * 1.2;
      }
      
      path += `L ${x} ${y} `;
    }
    
    ecgPath.setAttribute('d', path);
    ecgIndex = (ecgIndex + 2) % 1000;
    requestAnimationFrame(generateECGPath);
  };
  
  generateECGPath();

  // Biometric Terminal Logging
  const logMessages = [
    "ECG TELEMETRY: SYNC COMPLETE",
    "SYSTEM STATE: MONITORED STABLE",
    "OXYGEN SATURATION: 98.4% OPTIMAL",
    "BIO-BAND LINKED CORE INTERFACE",
    "CRITICAL VITAL ANALYSIS: PASSED",
    "METABOLIC COEFFICIENT: 1.14",
    "RECOVERY RATIO STATE: COMPILING..."
  ];

  setInterval(() => {
    const time = new Date();
    const timeStr = time.toTimeString().split(' ')[0];
    const randMsg = logMessages[Math.floor(Math.random() * logMessages.length)];
    
    const newLine = document.createElement('div');
    newLine.className = 'feed-line';
    newLine.innerHTML = `<span class="feed-time">[${timeStr}]</span><span class="feed-msg">${randMsg}</span>`;
    
    feedBox.appendChild(newLine);
    
    // Cap feed lines to avoid overflow leaks
    if (feedBox.children.length > 4) {
      feedBox.removeChild(feedBox.firstChild);
    }
    feedBox.scrollTop = feedBox.scrollHeight;
  }, 3500);


  /* ==========================================================================
     7. GYM FLOOR BLUEPRINT MAP SPEC DETAILS PANEL OVERLAY
     ========================================================================== */
  const blueprintZones = document.querySelectorAll('.blueprint-zone');
  const specsTitle = document.querySelector('.specs-title');
  const specsDesc = document.querySelector('.specs-desc');
  const specCapacity = document.getElementById('spec-capacity');
  const specDimensions = document.getElementById('spec-dimensions');
  const specAssetsList = document.querySelector('.specs-assets-list');

  // Sector Data Map
  const zoneDataMap = {
    cardio: {
      title: "Cardio Deck",
      desc: "Equipped with curved self-powered treadmills, specialized elliptical trainers, and interactive biometric display consoles compiling dynamic calorie outputs.",
      capacity: "24 / 35",
      dimensions: "18m x 12m",
      assets: ["14x Bio-Treadmills Pro", "8x Synced Air Bikes", "4x High-Flow Oxygen Chambers", "ECG Real-Time Screens"]
    },
    strength: {
      title: "Strength Arena",
      desc: "Massive mechanical racks, custom heavy loaded chrome iron plates, smart pulley tracking arrays, and structural bicep telemetry modules built for hypertrophic excellence.",
      capacity: "18 / 30",
      dimensions: "22m x 15m",
      assets: ["12x Smart Lifting Cages", "Dumbbells up to 90 KG", "Electromechanical Cable Pulley", "Flexing Sensor Triggers"]
    },
    combat: {
      title: "Combat Cage",
      desc: "Features our professional full-sized octagonal fighting arena alongside heavy structural leather bags, custom striking impact meters, and dynamic boxing trackers.",
      capacity: "6 / 15",
      dimensions: "10m x 10m (Octagon)",
      assets: ["Professional Octagonal Cage", "Water-Filled Heavy Punch Bags", "Strike Speed Sensor Panels", "Pro MMA Trainer Platform"]
    },
    recovery: {
      title: "Bio-Recovery Lab",
      desc: "Settle into sub-zero localized cryotherapy chambers, active performance hydro-pools, red-light biological cellular restructuring frames, and specialized recovery support.",
      capacity: "4 / 8",
      dimensions: "12m x 8m",
      assets: ["2x Sub-Zero Cryo Chambers", "Cellular Red-Light Beds", "Hydro-Jet Contrast Pool", "Oxygen Recovery Ports"]
    }
  };

  const updateSpecsPanel = (zoneKey) => {
    const data = zoneDataMap[zoneKey];
    if (!data) return;

    specsTitle.textContent = data.title;
    specsDesc.textContent = data.desc;
    specCapacity.textContent = data.capacity;
    specDimensions.textContent = data.dimensions;

    // Redraw Assets List
    specAssetsList.innerHTML = "";
    data.assets.forEach(asset => {
      const li = document.createElement('li');
      li.className = "specs-asset";
      li.innerHTML = `<i class="fa-solid fa-microchip"></i> <span>${asset}</span>`;
      specAssetsList.appendChild(li);
    });
  };

  blueprintZones.forEach(zone => {
    zone.addEventListener('mouseenter', () => {
      blueprintZones.forEach(z => z.classList.remove('active'));
      zone.classList.add('active');
      updateSpecsPanel(zone.dataset.zone);
    });
    
    zone.addEventListener('click', () => {
      blueprintZones.forEach(z => z.classList.remove('active'));
      zone.classList.add('active');
      updateSpecsPanel(zone.dataset.zone);
    });
  });


  /* ==========================================================================
     8. LOCAL INR MEMBERSHIP CALCULATOR
     ========================================================================== */
  const rangeDuration = document.getElementById('range-duration');
  const rangeCoaching = document.getElementById('range-coaching');
  const nutritionToggle = document.getElementById('nutrition-toggle');
  
  // Badges displays
  const durationValBadge = document.getElementById('duration-val-badge');
  const coachingValBadge = document.getElementById('coaching-val-badge');
  const rateValText = document.getElementById('rate-val-text');
  
  // Perks list nodes
  const perkPreloader = document.getElementById('perk-preloader');
  const perkFloor = document.getElementById('perk-floor');
  const perkLocker = document.getElementById('perk-locker');
  const perkCoaching = document.getElementById('perk-coaching');
  const perkNutrition = document.getElementById('perk-nutrition');

  const calculateMembership = () => {
    const months = parseInt(rangeDuration.value);
    const coachingSessions = parseInt(rangeCoaching.value);
    const addNutrition = nutritionToggle.checked;
    
    // 1. Base rate scales down with duration discounts
    let baseRatePerMonth = 4999;
    if (months >= 12) baseRatePerMonth = 3499;
    else if (months >= 6) baseRatePerMonth = 3999;
    else if (months >= 3) baseRatePerMonth = 4499;
    
    // 2. Personal coaching cost (₹1,500 per weekly session per month)
    const coachingRatePerMonth = coachingSessions * 1500;
    
    // 3. Nutrition plan cost (flat ₹2,500/mo)
    const nutritionRatePerMonth = addNutrition ? 2500 : 0;
    
    // 4. Combined total
    const totalRate = baseRatePerMonth + coachingRatePerMonth + nutritionRatePerMonth;
    
    // Localize updates to INR symbols
    rateValText.innerHTML = `₹${totalRate.toLocaleString()}<span class="rate-mo">/ month</span>`;
    
    // Badges update
    durationValBadge.textContent = `${months} ${months === 1 ? 'Month' : 'Months'}`;
    coachingValBadge.textContent = coachingSessions === 0 ? 'No Coaching' : `${coachingSessions} Session${coachingSessions > 1 ? 's' : ''} / Wk`;
    
    // Dynamic perks checklist highlighting
    if (coachingSessions > 0) {
      perkCoaching.className = "perk-item active";
      perkCoaching.querySelector('i').className = "fa-solid fa-circle-check";
    } else {
      perkCoaching.className = "perk-item";
      perkCoaching.querySelector('i').className = "fa-solid fa-circle-xmark";
    }
    
    if (addNutrition) {
      perkNutrition.className = "perk-item active";
      perkNutrition.querySelector('i').className = "fa-solid fa-circle-check";
    } else {
      perkNutrition.className = "perk-item";
      perkNutrition.querySelector('i').className = "fa-solid fa-circle-xmark";
    }
  };

  rangeDuration.addEventListener('input', calculateMembership);
  rangeCoaching.addEventListener('input', calculateMembership);
  nutritionToggle.addEventListener('change', calculateMembership);

  // Tick clicks updates duration slider
  document.querySelectorAll('.tick-row .tick-label').forEach(tick => {
    tick.addEventListener('click', () => {
      rangeDuration.value = tick.dataset.val;
      calculateMembership();
    });
  });

  // Calculate default values on init
  calculateMembership();


  /* ==========================================================================
     9. MULTIPHASE RESERVATION BOOKING MODAL
     ========================================================================== */
  const bookingModal = document.getElementById('booking-modal');
  const modalClose = document.querySelector('.modal-close-btn');
  const modalPhases = document.querySelectorAll('.modal-phase');
  const bookingForm = document.getElementById('modal-booking-form');
  
  // CTA open triggers
  const modalTriggers = document.querySelectorAll('.join-now-trigger, .btn-pricing-cta, .hero-booking-trigger');
  
  // Loading animation variables
  const loadPercentageText = document.getElementById('load-percentage-text');
  const returnToFloorBtn = document.getElementById('btn-return-floor');
  
  const openModal = () => {
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset to Phase 1 (Form)
    modalPhases.forEach(p => p.classList.remove('active'));
    document.getElementById('phase-form').classList.add('active');
  };

  const closeModal = () => {
    bookingModal.classList.remove('active');
    if (!mobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'auto';
    }
  };

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  modalClose.addEventListener('click', closeModal);
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal();
  });

  // Form submission & transitions
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple verification checkout
    const specialist = document.getElementById('modal-specialist').value;
    const date = document.getElementById('modal-date').value;
    const timeSlot = document.getElementById('modal-time').value;
    const waiver = document.getElementById('modal-waiver').checked;
    
    if (!specialist || !date || !timeSlot || !waiver) {
      alert("Please configure all session properties and accept the medical liability waiver.");
      return;
    }
    
    // Transition to Phase 2 (Loading synchronization)
    modalPhases.forEach(p => p.classList.remove('active'));
    document.getElementById('phase-loading').classList.add('active');
    
    // Run loading progress simulation
    let modalProgress = 0;
    const syncInterval = setInterval(() => {
      modalProgress += Math.floor(Math.random() * 12) + 5;
      if (modalProgress >= 100) {
        modalProgress = 100;
        clearInterval(syncInterval);
        
        // Transition to Phase 3 (Success confirmation logs)
        setTimeout(() => {
          // Dynamic logs printout
          const randomLockerNum = Math.floor(Math.random() * 80) + 10;
          document.getElementById('log-specialist').textContent = specialist;
          document.getElementById('log-slot').textContent = `${date} @ ${timeSlot}`;
          document.getElementById('log-locker').textContent = `LKR-${randomLockerNum}`;
          
          modalPhases.forEach(p => p.classList.remove('active'));
          document.getElementById('phase-success').classList.add('active');
        }, 500);
      }
      loadPercentageText.textContent = `SYNC PROGRESS: ${modalProgress}%`;
    }, 150);
  });

  returnToFloorBtn.addEventListener('click', closeModal);


  /* ==========================================================================
     10. VISITATION FORM SUBMISSION VALIDATION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('contact-name');
    const phoneInput = document.getElementById('contact-phone');
    const emailInput = document.getElementById('contact-email');
    const goalInput = document.getElementById('contact-goal');
    
    let hasErrors = false;
    
    // Validate Name (Min 2 chars)
    if (nameInput.value.trim().length < 2) {
      nameInput.classList.add('error');
      hasErrors = true;
    } else {
      nameInput.classList.remove('error');
    }
    
    // Validate Phone (Matches numeric sequence)
    const phonePattern = /^[0-9\-\+\s]{8,15}$/;
    if (!phonePattern.test(phoneInput.value.trim())) {
      phoneInput.classList.add('error');
      hasErrors = true;
    } else {
      phoneInput.classList.remove('error');
    }
    
    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailInput.classList.add('error');
      hasErrors = true;
    } else {
      emailInput.classList.remove('error');
    }
    
    // Validate Goals (min 5 chars)
    if (goalInput.value.trim().length < 5) {
      goalInput.classList.add('error');
      hasErrors = true;
    } else {
      goalInput.classList.remove('error');
    }

    if (!hasErrors) {
      alert("SUCCESS: Your Performance Tour Pass Request has been logged. Our elite coordinator will reach out shortly.");
      contactForm.reset();
    }
  });

  // Dynamic remove error classes on keystrokes
  const validationInputs = [
    document.getElementById('contact-name'),
    document.getElementById('contact-phone'),
    document.getElementById('contact-email'),
    document.getElementById('contact-goal')
  ];

  validationInputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        input.classList.remove('error');
      }
    });
  });

});
