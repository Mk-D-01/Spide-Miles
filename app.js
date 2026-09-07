/* ==========================================================================
   AARAMBH 4.0 // JAVASCRIPT CORE ENGINE
   Spider-Verse Multiverse Interaction, Leap of Faith Cinema,
   Live Spider-Pass Hologram Generator & Web Audio FX
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // State
  const state = {
    audioPlaying: false,
    audioInitialized: false,
    activeSpider: 'miles',
    passId: generatePassId(),
    registrationData: null
  };

  // DOM Elements
  const leapOverlay = document.getElementById('leapOfFaithOverlay');
  const leapVideo = document.getElementById('leapVideo');
  const leapVideoWrapper = document.getElementById('leapVideoWrapper');
  const leapPromptScreen = document.getElementById('leapPromptScreen');
  const leapCinemaHud = document.getElementById('leapCinemaHud');
  const leapTransitionFlash = document.getElementById('leapTransitionFlash');
  const btnTakeTheLeap = document.getElementById('btnTakeTheLeap');
  const btnSkipLeap = document.getElementById('btnSkipLeap');
  const hudSkipBtn = document.getElementById('hudSkipBtn');
  const hudMuteBtn = document.getElementById('hudMuteBtn');
  const hudProgressFill = document.getElementById('hudProgressFill');
  const navReplayLeap = document.getElementById('navReplayLeap');

  const themeAudio = document.getElementById('themeAudio');
  const audioBadge = document.getElementById('audioBadge');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioIcon = document.getElementById('audioIcon');

  const navHamburger = document.getElementById('navHamburger');
  const navMenu = document.getElementById('navMenu');
  const mainNav = document.getElementById('mainNav');

  const regForm = document.getElementById('regForm');
  const spiderPassCard = document.getElementById('spiderPassCard');
  const btnDownloadPass = document.getElementById('btnDownloadPass');
  const btnPrintPass = document.getElementById('btnPrintPass');
  const passQrCode = document.getElementById('passQrCode');
  const passSavedHint = document.getElementById('passSavedHint');
  const personaRadioGroup = document.getElementById('personaRadioGroup');

  const btnThwipTest = document.getElementById('btnThwipTest');
  const comicDecalContainer = document.getElementById('comicDecalContainer');

  // ==========================================================================
  // Web Audio Synthesizer (Realistic "THWIP!" & Spider-Sense Sound Effects)
  // ==========================================================================
  let audioCtx = null;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Synthesize iconic Spider-Man web-shooter "THWIP!" sound
  function playThwipSound() {
    try {
      initAudioContext();
      if (!audioCtx) return;

      const bufferSize = audioCtx.sampleRate * 0.15;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.03));
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3200, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.14);
      filter.Q.value = 3.5;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.7, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.14);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      noise.start();
    } catch (e) {
      // Audio context might be restricted before interaction
    }
  }

  // ==========================================================================
  // 1. LEAP OF FAITH CINEMATIC INTRO CONTROLLER
  // ==========================================================================
  function enterFestFromLeap() {
    // Climax Flash & Sound
    playThwipSound();
    leapTransitionFlash.classList.add('trigger');

    if (leapVideo) {
      leapVideo.pause();
    }

    setTimeout(() => {
      leapOverlay.classList.remove('active');
      leapTransitionFlash.classList.remove('trigger');
      leapVideoWrapper.classList.remove('playing');
      leapCinemaHud.classList.remove('visible');
      leapPromptScreen.style.display = 'block';

      // Start the atmospheric Spider-Verse theme
      startThemeAudio();

      // Trigger welcoming confetti blast
      if (window.confetti) {
        window.confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#ff0b47', '#00f3ff', '#ffe600']
        });
      }
    }, 600);
  }

  if (btnTakeTheLeap) {
    btnTakeTheLeap.addEventListener('click', () => {
      initAudioContext();
      playThwipSound();

      leapPromptScreen.style.display = 'none';
      leapVideoWrapper.classList.add('playing');
      leapCinemaHud.classList.add('visible');

      if (leapVideo) {
        leapVideo.currentTime = 0;
        leapVideo.muted = false;
        leapVideo.play().catch(err => {
          console.log('Autoplay muted fallback:', err);
          leapVideo.muted = true;
          leapVideo.play();
        });
      }
    });
  }

  if (btnSkipLeap) {
    btnSkipLeap.addEventListener('click', () => {
      enterFestFromLeap();
    });
  }

  if (hudSkipBtn) {
    hudSkipBtn.addEventListener('click', () => {
      enterFestFromLeap();
    });
  }

  if (hudMuteBtn && leapVideo) {
    hudMuteBtn.addEventListener('click', () => {
      leapVideo.muted = !leapVideo.muted;
      hudMuteBtn.innerHTML = leapVideo.muted 
        ? '<i class="fa-solid fa-volume-xmark"></i>' 
        : '<i class="fa-solid fa-volume-high"></i>';
    });
  }

  if (leapVideo) {
    leapVideo.addEventListener('timeupdate', () => {
      if (leapVideo.duration) {
        const progress = (leapVideo.currentTime / leapVideo.duration) * 100;
        if (hudProgressFill) hudProgressFill.style.width = `${progress}%`;

        // Automatically dive into fest near the end (climax transition)
        if (leapVideo.duration - leapVideo.currentTime < 1.8 && leapOverlay.classList.contains('active')) {
          enterFestFromLeap();
        }
      }
    });

    leapVideo.addEventListener('ended', () => {
      if (leapOverlay.classList.contains('active')) {
        enterFestFromLeap();
      }
    });
  }

  // Replay Intro from Navbar
  if (navReplayLeap) {
    navReplayLeap.addEventListener('click', () => {
      leapOverlay.classList.add('active');
      leapPromptScreen.style.display = 'block';
      leapVideoWrapper.classList.remove('playing');
      leapCinemaHud.classList.remove('visible');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==========================================================================
  // 2. BACKGROUND THEME AUDIO CONTROLLER
  // ==========================================================================
  function startThemeAudio() {
    if (!themeAudio) return;
    themeAudio.volume = 0.5;
    themeAudio.play().then(() => {
      state.audioPlaying = true;
      audioBadge.classList.add('playing');
      audioIcon.className = 'fa-solid fa-volume-high';
    }).catch(err => {
      console.log('Audio autoplay prevented by user browser policy:', err);
    });
  }

  function toggleThemeAudio() {
    if (!themeAudio) return;
    initAudioContext();
    if (themeAudio.paused) {
      themeAudio.volume = 0.5;
      themeAudio.play().then(() => {
        state.audioPlaying = true;
        audioBadge.classList.add('playing');
        audioIcon.className = 'fa-solid fa-volume-high';
      });
    } else {
      themeAudio.pause();
      state.audioPlaying = false;
      audioBadge.classList.remove('playing');
      audioIcon.className = 'fa-solid fa-volume-xmark';
    }
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', toggleThemeAudio);
  }

  // ==========================================================================
  // 3. SPIDER-VERSE TRACKS & "MEET THE SPIDERS" DATA
  //    (Faithfully matching user's reference images)
  // ==========================================================================
  const SPIDER_TRACKS = {
    miles: {
      heroName: 'Miles Morales',
      dimension: 'EARTH-1610',
      icon: '🕷️',
      trackId: 'TRACK // 01',
      title: 'WEB-WEAVER HACKATHON',
      sub: '24-HR FLAGSHIP MULTIVERSE HACKATHON',
      desc: 'Build groundbreaking full-stack web, mobile, or decentralized applications that solve real-world problems. Harness APIs, AI models, and cloud services to spin webs of digital innovation.',
      teamSize: '1 - 4 Members',
      prize: '₹30,000',
      superpower: 'Venom Strike (Rapid Deployment)',
      techFocus: 'Next.js / Web3 / Cloud / AI',
      color: '#ff0b47'
    },
    peter: {
      heroName: 'Peter B. Parker',
      dimension: 'EARTH-616',
      icon: '💻',
      trackId: 'TRACK // 02',
      title: 'SPIDER-SENSE DSA ARENA',
      sub: 'COMPETITIVE PROGRAMMING & ALGORITHM BLITZ',
      desc: 'Test your raw problem-solving speed and algorithmic intuition. Tackle grueling algorithmic puzzles, dynamic programming matrices, and graph challenges under intense countdown pressure.',
      teamSize: 'Solo Spiders Only',
      prize: '₹12,000',
      superpower: 'Spider-Sense (Split-Second Reflexes)',
      techFocus: 'C++ / Java / Python / DSA / Math',
      color: '#00f3ff'
    },
    gwen: {
      heroName: 'Gwen Stacy',
      dimension: 'EARTH-65',
      icon: '🎨',
      trackId: 'TRACK // 03',
      title: 'DESIGN-VERSE UI/UX SHOWCASE',
      sub: 'CREATIVE TECH & MULTIVERSE EXPERIENCE DESIGN',
      desc: 'Craft visually stunning, high-energy interfaces inspired by Into the Spider-Verse. Blend kinetic motion, chromatic typography, halftone textures, and futuristic micro-interactions.',
      teamSize: '1 - 2 Members',
      prize: '₹10,000',
      superpower: 'Dimensional Leap (Aesthetic Mastery)',
      techFocus: 'Figma / CSS Keyframes / WebGL / 3D',
      color: '#ff66c4'
    },
    noir: {
      heroName: 'Spider-Noir',
      dimension: 'EARTH-90214',
      icon: '🕵️',
      trackId: 'TRACK // 04',
      title: 'BUG HUNTER CTF ARENA',
      sub: 'CYBERSECURITY & PENETRATION TESTING CTF',
      desc: 'Step into the dark alleys of cyberspace. Crack steganography, reverse engineer binary payloads, exploit web vulnerabilities, and retrieve classified multi-dimensional flags.',
      teamSize: '1 - 3 Members',
      prize: '₹15,000',
      superpower: 'Shadow Investigation (Zero-Day Exploits)',
      techFocus: 'Linux / Wireshark / Cryptography / CTF',
      color: '#e0e0e0'
    },
    peni: {
      heroName: 'Peni Parker & SP//DR',
      dimension: 'EARTH-14512',
      icon: '🤖',
      trackId: 'TRACK // 05',
      title: 'MULTIVERSE AI CHALLENGE',
      sub: 'GENERATIVE AI & MACHINE LEARNING SPRINT',
      desc: 'Train intelligent neural architectures that predict, generate, and adapt. Build autonomous agents, LLM toolchains, or computer vision models to solve mission-critical challenges.',
      teamSize: '1 - 4 Members',
      prize: '₹15,000',
      superpower: 'Neural Cyberlink (Model Optimization)',
      techFocus: 'PyTorch / LangChain / HuggingFace / APIs',
      color: '#7b2cbf'
    },
    ham: {
      heroName: 'Peter Porker (Spider-Ham)',
      dimension: 'EARTH-8311',
      icon: '🐷',
      trackId: 'TRACK // 06',
      title: 'ROBO-STRIKE HARDWARE LAB',
      sub: 'ROBOTICS, IOT & EMBEDDED SYSTEMS',
      desc: 'Bring physical hardware to life. Create IoT sensors, autonomous rovers, or smart automation gadgets that interact directly with the physical universe using microcontrollers.',
      teamSize: '1 - 4 Members',
      prize: '₹10,000',
      superpower: 'Anvil Physics (Hardware Crafting)',
      techFocus: 'Arduino / ESP32 / Raspberry Pi / Sensors',
      color: '#ffbd2e'
    }
  };

  const stageHeroName = document.getElementById('stageHeroName');
  const stageDimensionPill = document.getElementById('stageDimensionPill');
  const stageAvatarIcon = document.getElementById('stageAvatarIcon');
  const stageTrackId = document.getElementById('stageTrackId');
  const stageTrackTitle = document.getElementById('stageTrackTitle');
  const stageTrackSub = document.getElementById('stageTrackSub');
  const stageTrackDesc = document.getElementById('stageTrackDesc');
  const stageTeamSize = document.getElementById('stageTeamSize');
  const stageTrackPrize = document.getElementById('stageTrackPrize');
  const stageSuperpower = document.getElementById('stageSuperpower');
  const stageTechFocus = document.getElementById('stageTechFocus');
  const stageRegisterBtn = document.getElementById('stageRegisterBtn');
  const stageRulesBtn = document.getElementById('stageRulesBtn');
  const trackSelect = document.getElementById('trackSelect');

  function switchSpiderTrack(spiderKey) {
    const data = SPIDER_TRACKS[spiderKey];
    if (!data) return;

    state.activeSpider = spiderKey;

    // Update active tab buttons
    document.querySelectorAll('.spider-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.spider === spiderKey);
    });

    // Animate stage update with comic pop
    if (stageHeroName) stageHeroName.textContent = data.heroName;
    if (stageDimensionPill) stageDimensionPill.textContent = data.dimension;
    if (stageAvatarIcon) stageAvatarIcon.textContent = data.icon;
    if (stageTrackId) stageTrackId.textContent = data.trackId;
    if (stageTrackTitle) stageTrackTitle.textContent = data.title;
    if (stageTrackSub) stageTrackSub.textContent = data.sub;
    if (stageTrackDesc) stageTrackDesc.textContent = data.desc;
    if (stageTeamSize) stageTeamSize.textContent = data.teamSize;
    if (stageTrackPrize) stageTrackPrize.textContent = data.prize;
    if (stageSuperpower) stageSuperpower.textContent = data.superpower;
    if (stageTechFocus) stageTechFocus.textContent = data.techFocus;

    // Play thwip sound
    playThwipSound();
  }

  // Register track tab clicks
  document.querySelectorAll('.spider-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchSpiderTrack(btn.dataset.spider);
    });
  });

  if (stageRegisterBtn) {
    stageRegisterBtn.addEventListener('click', () => {
      const currentData = SPIDER_TRACKS[state.activeSpider];
      // Preselect track in registration dropdown
      if (trackSelect && currentData) {
        for (let i = 0; i < trackSelect.options.length; i++) {
          if (trackSelect.options[i].text.includes(currentData.title.split(' ')[0])) {
            trackSelect.selectedIndex = i;
            break;
          }
        }
      }
      // Scroll to registration
      const regSection = document.getElementById('register');
      if (regSection) {
        regSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (stageRulesBtn) {
    stageRulesBtn.addEventListener('click', () => {
      const faqSection = document.getElementById('faq');
      if (faqSection) {
        faqSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ==========================================================================
  // 4. TIMELINE DAY SWITCHER
  // ==========================================================================
  const btnDay1 = document.getElementById('btnDay1');
  const btnDay2 = document.getElementById('btnDay2');
  const day1Timeline = document.getElementById('day1Timeline');
  const day2Timeline = document.getElementById('day2Timeline');

  window.switchDay = function(day) {
    playThwipSound();
    if (day === 1) {
      if (btnDay1) btnDay1.classList.add('active');
      if (btnDay2) btnDay2.classList.remove('active');
      if (day1Timeline) day1Timeline.classList.add('active');
      if (day2Timeline) day2Timeline.classList.remove('active');
    } else {
      if (btnDay1) btnDay1.classList.remove('active');
      if (btnDay2) btnDay2.classList.add('active');
      if (day1Timeline) day1Timeline.classList.remove('active');
      if (day2Timeline) day2Timeline.classList.add('active');
    }
  };

  if (btnDay1) btnDay1.addEventListener('click', () => window.switchDay(1));
  if (btnDay2) btnDay2.addEventListener('click', () => window.switchDay(2));

  // ==========================================================================
  // 5. REGISTRATION & DYNAMIC SPIDER-PASS GENERATION
  // ==========================================================================
  function generatePassId() {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `CODEV-SP4-${randomNum}`;
  }

  // Pass preview fields
  const passNameVal = document.getElementById('passNameVal');
  const passCollegeVal = document.getElementById('passCollegeVal');
  const passTrackVal = document.getElementById('passTrackVal');
  const passModeVal = document.getElementById('passModeVal');
  const passIdVal = document.getElementById('passIdVal');
  const passAvatarArt = document.getElementById('passAvatarArt');
  const passPersonaTag = document.getElementById('passPersonaTag');

  const fullNameInput = document.getElementById('fullName');
  const collegeInput = document.getElementById('collegeName');
  const teamModeSelect = document.getElementById('teamMode');
  const teamNameRow = document.getElementById('teamNameRow');

  // Emoji map for Spider Personas
  const personaEmojis = {
    'Miles Morales': '🕷️',
    'Spider-Gwen': '🎨',
    'Peter B. Parker': '💻',
    'Spider-Noir': '🕵️',
    'Peni Parker': '🤖',
    'Spider-Ham': '🐷'
  };

  function updatePassPreview() {
    const name = fullNameInput && fullNameInput.value.trim() ? fullNameInput.value.trim() : 'MILES MORALES';
    const college = collegeInput && collegeInput.value.trim() ? collegeInput.value.trim().toUpperCase() : 'BROOKLYN VISIONS ACADEMY';
    const track = trackSelect ? trackSelect.value.split(' ')[0] : 'WEB-WEAVER';
    const mode = teamModeSelect ? teamModeSelect.value : 'Solo Spider';

    const selectedPersonaInput = document.querySelector('input[name="spiderPersona"]:checked');
    const persona = selectedPersonaInput ? selectedPersonaInput.value : 'Miles Morales';

    if (passNameVal) passNameVal.textContent = name.toUpperCase();
    if (passCollegeVal) passCollegeVal.textContent = college;
    if (passTrackVal) passTrackVal.textContent = track.toUpperCase();
    if (passModeVal) passModeVal.textContent = mode.toUpperCase();
    if (passPersonaTag) passPersonaTag.textContent = persona.toUpperCase();
    if (passAvatarArt) passAvatarArt.textContent = personaEmojis[persona] || '🕷️';
    if (passIdVal) passIdVal.textContent = state.passId;

    renderPassQRCode(name, track);
  }

  // Real-time dynamic input listening
  if (fullNameInput) fullNameInput.addEventListener('input', updatePassPreview);
  if (collegeInput) collegeInput.addEventListener('input', updatePassPreview);
  if (trackSelect) trackSelect.addEventListener('change', updatePassPreview);
  if (teamModeSelect) {
    teamModeSelect.addEventListener('change', () => {
      if (teamNameRow) {
        teamNameRow.style.display = (teamModeSelect.value !== 'Solo Spider') ? 'block' : 'none';
      }
      updatePassPreview();
    });
  }

  // Persona selection change
  if (personaRadioGroup) {
    personaRadioGroup.querySelectorAll('.persona-option').forEach(option => {
      option.addEventListener('click', () => {
        personaRadioGroup.querySelectorAll('.persona-option').forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
        const radio = option.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        playThwipSound();
        updatePassPreview();
      });
    });
  }

  // QR Code Rendering Function
  function renderPassQRCode(name, track) {
    if (!passQrCode) return;
    passQrCode.innerHTML = '';

    const qrData = `AARAMBH4:${state.passId}:${encodeURIComponent(name)}:${encodeURIComponent(track)}`;

    if (window.QRCode) {
      try {
        new window.QRCode(passQrCode, {
          text: qrData,
          width: 68,
          height: 68,
          colorDark: "#000000",
          colorLight: "#ffffff",
          correctLevel: window.QRCode.CorrectLevel.M
        });
        return;
      } catch (e) {
        // Fallback below
      }
    }

    // Canvas fallback if QRCode library fails to load
    const canvas = document.createElement('canvas');
    canvas.width = 68;
    canvas.height = 68;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 68, 68);
      ctx.fillStyle = '#000000';
      // Draw simulated authentic QR matrix
      ctx.fillRect(4, 4, 18, 18);
      ctx.fillRect(46, 4, 18, 18);
      ctx.fillRect(4, 46, 18, 18);
      ctx.clearRect(8, 8, 10, 10);
      ctx.clearRect(50, 8, 10, 10);
      ctx.clearRect(8, 50, 10, 10);
      ctx.fillRect(11, 11, 4, 4);
      ctx.fillRect(53, 11, 4, 4);
      ctx.fillRect(11, 53, 4, 4);
      // Random mock matrix dots
      for (let x = 0; x < 60; x += 6) {
        for (let y = 0; y < 60; y += 6) {
          if (Math.random() > 0.5) ctx.fillRect(x + 4, y + 4, 4, 4);
        }
      }
    }
    passQrCode.appendChild(canvas);
  }

  // Form Submission
  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = fullNameInput.value.trim();
      const email = document.getElementById('emailAddr').value.trim();
      const phone = document.getElementById('phoneNum').value.trim();
      const college = collegeInput.value.trim();

      // Reset errors
      document.getElementById('nameError').textContent = '';
      document.getElementById('emailError').textContent = '';
      document.getElementById('phoneError').textContent = '';
      document.getElementById('collegeError').textContent = '';

      let hasError = false;
      if (!name) {
        document.getElementById('nameError').textContent = 'Please enter your full name.';
        hasError = true;
      }
      if (!email || !email.includes('@')) {
        document.getElementById('emailError').textContent = 'Please provide a valid email address.';
        hasError = true;
      }
      if (!phone || phone.length < 8) {
        document.getElementById('phoneError').textContent = 'Please enter a valid contact number.';
        hasError = true;
      }
      if (!college) {
        document.getElementById('collegeError').textContent = 'Please enter your college or institution name.';
        hasError = true;
      }

      if (hasError) return;

      const selectedPersona = document.querySelector('input[name="spiderPersona"]:checked').value;
      const registration = {
        passId: state.passId,
        name,
        email,
        phone,
        college,
        persona: selectedPersona,
        track: trackSelect.value,
        teamMode: teamModeSelect.value,
        teamName: document.getElementById('teamName') ? document.getElementById('teamName').value : '',
        timestamp: new Date().toISOString()
      };

      // Save to localStorage
      try {
        localStorage.setItem('aarambh4_pass', JSON.stringify(registration));
      } catch (err) {}

      updatePassPreview();
      playThwipSound();

      // Grand celebration effect
      if (window.confetti) {
        window.confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#ff0b47', '#00f3ff', '#ffe600', '#ffffff']
        });
      }

      if (passSavedHint) {
        passSavedHint.innerHTML = `<i class="fa-solid fa-circle-check"></i> Registration Confirmed! Spider-Pass Issued to ${name}.`;
        passSavedHint.style.color = '#ffe600';
      }

      // Smooth scroll to card
      if (spiderPassCard) {
        spiderPassCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // Load existing pass from localStorage if available
  try {
    const cachedPass = localStorage.getItem('aarambh4_pass');
    if (cachedPass) {
      const data = JSON.parse(cachedPass);
      state.passId = data.passId || state.passId;
      if (fullNameInput) fullNameInput.value = data.name || '';
      if (document.getElementById('emailAddr')) document.getElementById('emailAddr').value = data.email || '';
      if (document.getElementById('phoneNum')) document.getElementById('phoneNum').value = data.phone || '';
      if (collegeInput) collegeInput.value = data.college || '';
      if (trackSelect && data.track) trackSelect.value = data.track;
      if (teamModeSelect && data.teamMode) teamModeSelect.value = data.teamMode;

      if (data.persona && personaRadioGroup) {
        const matchingRadio = personaRadioGroup.querySelector(`input[value="${data.persona}"]`);
        if (matchingRadio) {
          matchingRadio.checked = true;
          personaRadioGroup.querySelectorAll('.persona-option').forEach(o => o.classList.remove('selected'));
          matchingRadio.closest('.persona-option').classList.add('selected');
        }
      }

      updatePassPreview();
      if (passSavedHint) {
        passSavedHint.innerHTML = `<i class="fa-solid fa-circle-check"></i> Welcome back, ${data.name}! Your Spider-Pass is active.`;
      }
    } else {
      updatePassPreview();
    }
  } catch (err) {
    updatePassPreview();
  }

  // Download Spider-Pass as PNG
  if (btnDownloadPass) {
    btnDownloadPass.addEventListener('click', () => {
      playThwipSound();
      if (window.html2canvas && spiderPassCard) {
        btnDownloadPass.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> GENERATING PNG...';
        window.html2canvas(spiderPassCard, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#090a10'
        }).then(canvas => {
          const image = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.download = `${state.passId}_Aarambh4_Pass.png`;
          link.href = image;
          link.click();
          btnDownloadPass.innerHTML = '<i class="fa-solid fa-download"></i> DOWNLOAD PASS (PNG)';
        }).catch(err => {
          console.error(err);
          window.print();
          btnDownloadPass.innerHTML = '<i class="fa-solid fa-download"></i> DOWNLOAD PASS (PNG)';
        });
      } else {
        window.print();
      }
    });
  }

  // Print Pass
  if (btnPrintPass) {
    btnPrintPass.addEventListener('click', () => {
      window.print();
    });
  }

  // ==========================================================================
  // 6. COUNTDOWN TIMER ENGINE (OCTOBER 15, 2026)
  // ==========================================================================
  const targetDate = new Date('2026-10-15T09:00:00+05:30').getTime();
  const daysVal = document.getElementById('daysVal');
  const hoursVal = document.getElementById('hoursVal');
  const minutesVal = document.getElementById('minutesVal');
  const secondsVal = document.getElementById('secondsVal');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (daysVal) daysVal.textContent = String(days).padStart(2, '0');
      if (hoursVal) hoursVal.textContent = String(hours).padStart(2, '0');
      if (minutesVal) minutesVal.textContent = String(minutes).padStart(2, '0');
      if (secondsVal) secondsVal.textContent = String(seconds).padStart(2, '0');
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ==========================================================================
  // 7. COMIC "THWIP!" ACTION DECALS ON SCREEN CLICK
  // ==========================================================================
  const COMIC_WORDS = ['THWIP! 🕸️', 'BAM! 💥', 'POW! ⚡', 'ZAP! ⚡', 'WHAT\'S UP DANGER!'];

  function spawnComicDecal(x, y, text) {
    if (!comicDecalContainer) return;

    const decal = document.createElement('div');
    decal.className = 'comic-decal-pop';
    decal.textContent = text || COMIC_WORDS[Math.floor(Math.random() * COMIC_WORDS.length)];

    const randomAngle = (Math.random() * 30 - 15) + 'deg';
    decal.style.setProperty('--rot', randomAngle);
    decal.style.left = `${x}px`;
    decal.style.top = `${y}px`;

    comicDecalContainer.appendChild(decal);
    playThwipSound();

    setTimeout(() => {
      decal.remove();
    }, 700);
  }

  // Interactive Easter Egg button
  if (btnThwipTest) {
    btnThwipTest.addEventListener('click', (e) => {
      const rect = btnThwipTest.getBoundingClientRect();
      spawnComicDecal(rect.left + rect.width / 2, rect.top - 20, 'THWIP! 🕸️');
    });
  }

  // Navbar scroll background effect
  window.addEventListener('scroll', () => {
    if (mainNav) {
      if (window.scrollY > 50) {
        mainNav.classList.add('scrolled');
      } else {
        mainNav.classList.remove('scrolled');
      }
    }
  });

  // Mobile Hamburger Menu
  if (navHamburger && navMenu) {
    navHamburger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    // Close mobile menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
        playThwipSound();
      }
    });
  });

  console.log('%c🕷️ AARAMBH 4.0 // CODEV MULTIVERSE ACTIVATED', 'color: #ff0b47; font-size: 16px; font-weight: bold; background: #000; padding: 6px 12px;');
});
