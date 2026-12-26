// Single source of truth for Md Shahbaz Hashmi Ansari's portfolio.
// Powers both the Human UI and Machine (.md) interface.

(function (global) {
  const SITE = {
    name: "Md Shahbaz Hashmi Ansari",
    shortName: "Shahbaz",
    brandWordmark: "SHAHBAZ",
    location: "Siliguri, West Bengal, India",
    tagline: "I love building AI, software, and hardware.",
    bio: "B.Tech CSE student in Siliguri. I build practical tools across software, edge AI, and electronics, and run two YouTube channels in between.",
    email: "shahbazhashmi14a@gmail.com",
    avatar: "/assets/avatar.png",
    githubUser: "ShahbazCoder1",
    githubCaption: "(yes, I ship both code and soldering burns)",
    copyright: "© 2026 Md Shahbaz Hashmi Ansari",
    links: {
      github: "https://github.com/ShahbazCoder1",
      linkedin: "https://www.linkedin.com/in/shahbaz-hashmi-ansari/",
      x: "https://x.com/Sketchwarexpert",
      youtubeRobo: "https://www.youtube.com/@roboatticLab",
      youtubeSketch: "https://www.youtube.com/@SketchwareExpert",
      instructables: "https://www.instructables.com/member/Shahbaz%20Hashmi%20Ansari",
      hackster: "https://www.hackster.io/roboattic_Lab",
      roboatticSite: "https://roboatticlab.com",
      devloper: "https://devloper.xyz",
      meet: "https://meet.devloper.xyz",
      vibekode: "https://vibekode.studio.devloper.xyz/"
    },
    story: [
      {
        text: "Grew up in Siliguri, West Bengal.",
        md: "Grew up in Siliguri, West Bengal."
      },
      {
        text: "Finished ISC science at St. James' School, then started B.Tech CSE at Siliguri Institute of Technology (class of 2028).",
        md: "Finished ISC science at St. James' School, then started B.Tech CSE at Siliguri Institute of Technology (class of 2028)."
      },
      {
        html: 'Started messing with Android apps and Arduino early. That turned into <a href="https://www.youtube.com/@SketchwareExpert" target="_blank" rel="noopener noreferrer">Sketchware Expert</a> (~4K subs, Hindi no-code) and <a href="https://roboatticlab.com" target="_blank" rel="noopener noreferrer">roboattic Lab</a> (robotics &amp; DIY electronics, 30 Instructables, 141K+ views, 10+ featured, and 28 Hackster projects at #314 community ranking).',
        md: "Started messing with Android apps and Arduino early. That turned into [Sketchware Expert](https://www.youtube.com/@SketchwareExpert) (~4K subs, Hindi no-code) and [roboattic Lab](https://roboatticlab.com) (robotics & DIY electronics, 30 Instructables, 141K+ views, 10+ featured, and 28 Hackster projects at #314 community ranking)."
      },
      {
        text: "Worked with hardware brands like Seeed Studio, JLCMC, NextPCB, D-Robotics, and RapidDirect.",
        md: "Worked with hardware brands like Seeed Studio, JLCMC, NextPCB, D-Robotics, and RapidDirect."
      },
      {
        text: "Interned on hardware and software R&D at Blackspektro (Nov 2025 to Jan 2026) and built the firmware and MQTT pipeline for Project Oasis.",
        md: "Interned on hardware and software R&D at Blackspektro (Nov 2025 to Jan 2026) and built the firmware and MQTT pipeline for Project Oasis."
      },
      {
        html: 'Founded <a href="https://devloper.xyz" target="_blank" rel="noopener noreferrer">Devloper.xyz</a>, launched an Android app that crossed 1,000+ Play Store downloads, and shipped <a href="https://vibekode.studio.devloper.xyz/" target="_blank" rel="noopener noreferrer">VibeKode Studio</a> and <a href="https://meet.devloper.xyz" target="_blank" rel="noopener noreferrer">Meet</a>.',
        md: "Founded [Devloper.xyz](https://devloper.xyz), launched an Android app that crossed 1,000+ Play Store downloads, and shipped [VibeKode Studio](https://vibekode.studio.devloper.xyz/) and [Meet](https://meet.devloper.xyz)."
      },
      {
        html: "<strong>Team:</strong> Led Team Grainz to the SIH 2025 Grand Finale.",
        md: "**Team:** Led Team Grainz to the SIH 2025 Grand Finale."
      },
      {
        html: "<strong>Solo:</strong> Built on my own and won the Agentic AI Premier League by GDG Siliguri (GazeConnect), placed 1st Runner-up at GDG Siliguri Code For Communities: Toy Train Edition (TrackGuard DHR), and finished Runner-up in the Make It Wearable Engineering Student Contest.",
        md: "**Solo:** Built on my own and won the Agentic AI Premier League by GDG Siliguri (GazeConnect), placed 1st Runner-up at GDG Siliguri Code For Communities: Toy Train Edition (TrackGuard DHR), and finished Runner-up in the Make It Wearable Engineering Student Contest."
      },
      {
        text: "Now, sharpening software engineering fundamentals and building cool stuff.",
        md: "Now, sharpening software engineering fundamentals and building cool stuff."
      }
    ],
    writing: [
      {
        title: "Kiaarc: Push-to-Talk Wireless AI Dictation Keyboard (ESP32-S3)",
        date: "Dec 2026",
        year: "2026",
        source: "GitHub",
        url: "https://github.com/ShahbazCoder1/Kiaarc-Esp32-AI-Keyboard",
        featured: true
      },
      {
        title: "DIY Long-Range LoRa RC Tank Using Arduino Uno",
        date: "May 2026",
        year: "2026",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: false
      },
      {
        title: "How I Built a Custom Long Range LoRa Controller from Scratch",
        date: "May 2026",
        year: "2026",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: true
      },
      {
        title: "DIY Macropad with Animated OLED Eyes & Productive Keys",
        date: "Apr 2026",
        year: "2026",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: true
      },
      {
        title: "WiFi Controlled Car with Gyroscope and Joystick Control",
        date: "Mar 2026",
        year: "2026",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: false
      },
      {
        title: "I Built an AI Toll Booth for India (RDK X5 + YOLOv8)",
        date: "Mar 2026",
        year: "2026",
        source: "Hackster",
        url: "https://www.hackster.io/roboattic_Lab",
        featured: true
      },
      {
        title: "DIY Voice-Controlled Car That Listens (No Phone Needed)",
        date: "Mar 2026",
        year: "2026",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: false
      },
      {
        title: "How to Build a Desktop Companion Robot (ESP32-S3)",
        date: "Feb 2026",
        year: "2026",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: true
      },
      {
        title: "ESP32 PC Performance Monitor on E-Ink",
        date: "Jan 2026",
        year: "2026",
        source: "Instructables",
        url: "https://www.instructables.com/member/Shahbaz%20Hashmi%20Ansari",
        featured: false
      },
      {
        title: "Build a Portable Decibel Meter with Raspberry Pi Pico",
        date: "Jan 2026",
        year: "2026",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: false
      },
      {
        title: "Build a GPS Vehicle Tracker with RPi Pico & MicroPython",
        date: "Oct 2025",
        year: "2025",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: false
      },
      {
        title: "Build a DIY AI Pin: Real-Life Jarvis with ESP32-S3",
        date: "Aug 2025",
        year: "2025",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: false
      },
      {
        title: "DIY Arduino FFT Audio Spectrum Visualizer",
        date: "Aug 2025",
        year: "2025",
        source: "roboattic Lab",
        url: "https://roboatticlab.com",
        featured: false
      }
    ],
    featuredHomeStuff: [
      {
        name: "GazeConnect",
        tag: "Solo · Hackathon Winner",
        description: "Offline eye-gaze communication tool for ALS patients. Facial gaze tracking + Gemma 4 on-device. Built solo, winner of Agentic AI Premier League by GDG Siliguri.",
        url: "https://github.com/ShahbazCoder1/GazeConnect",
        displayUrl: "github.com/ShahbazCoder1/GazeConnect"
      },
      {
        name: "TrackGuard DHR",
        tag: "Solo · 1st Runner-up",
        description: "Offline-first railway hazard reporting app and supervisor dashboard for the Darjeeling Himalayan Railway. Flutter, SQLite, and Gemma. Built solo, 1st Runner-up at GDG Siliguri Code For Communities (Toy Train Edition).",
        url: "https://github.com/ShahbazCoder1/TrackGuard-DHR-App",
        displayUrl: "github.com/ShahbazCoder1/TrackGuard-DHR-App"
      },
      {
        name: "Kiaarc ESP32 AI Keyboard",
        tag: "Open source · Hardware",
        description: "Push-to-talk wireless AI dictation keyboard on Seeed XIAO ESP32-S3 Sense. BLE HID, Groq Whisper STT, and LLM self-correction cleanup for English and Hinglish.",
        url: "https://github.com/ShahbazCoder1/Kiaarc-Esp32-AI-Keyboard",
        displayUrl: "github.com/ShahbazCoder1/Kiaarc-Esp32-AI-Keyboard"
      },
      {
        name: "meet",
        tag: "Open source · Live",
        description: "Lightweight peer-to-peer WebRTC video meeting app with chat and screen sharing, designed to use less memory than comparable meeting apps.",
        url: "https://meet.devloper.xyz",
        displayUrl: "meet.devloper.xyz"
      }
    ],
    featuredStuffPage: [
      {
        name: "GazeConnect",
        tag: "Solo · Winner",
        description: "Offline eye-gaze communication tool for ALS patients. OpenCV + Gemma 4 + Supermemory Local turn keywords into first-person sentences on-device. Winner, Agentic AI Premier League (GDG Siliguri).",
        url: "https://github.com/ShahbazCoder1/GazeConnect"
      },
      {
        name: "TrackGuard DHR",
        tag: "Solo · 1st Runner-up",
        description: "Offline-first railway inspection and AI-assisted hazard reporting app for the Darjeeling Himalayan Railway. 1st Runner-up, GDG Siliguri Code For Communities (Toy Train Edition).",
        url: "https://github.com/ShahbazCoder1/TrackGuard-DHR-App"
      },
      {
        name: "Kiaarc ESP32 AI Keyboard",
        tag: "Open source",
        description: "Wireless BLE HID dictation keyboard with Seeed XIAO ESP32-S3 Sense, Groq Whisper speech-to-text, and English + Hinglish LLM cleanup.",
        url: "https://github.com/ShahbazCoder1/Kiaarc-Esp32-AI-Keyboard"
      },
      {
        name: "meet",
        tag: "Live product",
        description: "Peer-to-peer WebRTC video call app with chat and screen sharing, live at meet.devloper.xyz.",
        url: "https://meet.devloper.xyz"
      },
      {
        name: "Devloper.xyz",
        tag: "Product",
        description: "My developer hub for side projects, Android apps, student startup ideas, and technical writing.",
        url: "https://devloper.xyz"
      },
      {
        name: "VibeKode Studio",
        tag: "Product",
        description: "AI-powered web app builder launched in January 2026.",
        url: "https://vibekode.studio.devloper.xyz/"
      },
      {
        name: "roboattic Lab",
        tag: "Brand",
        description: "Robotics and DIY electronics tutorials, YouTube builds, and collaborations with Seeed Studio, JLCMC, NextPCB, D-Robotics, and RapidDirect.",
        url: "https://roboatticlab.com"
      }
    ],
    moreExperiments: [
      {
        name: "Sketchware Expert",
        tag: "Content",
        description: "Hindi no-code Android development YouTube channel (~4K subscribers).",
        url: "https://www.youtube.com/@SketchwareExpert"
      },
      {
        name: "Taskora",
        tag: "Open source",
        description: "Privacy-first, local-first productivity workspace with Kanban boards, Pomodoro timer, and serverless P2P sync over WebRTC.",
        url: "https://github.com/ShahbazCoder1/Taskora"
      },
      {
        name: "ANPR Toll Booth (RDK X5)",
        tag: "Edge AI",
        description: "Hardware-accelerated Indian license plate recognition and toll booth system using YOLOv8, RapidOCR, and Flask on D-Robotics RDK X5.",
        url: "https://github.com/ShahbazCoder1/ANPR-System-RDK-X5"
      },
      {
        name: "Orbit",
        tag: "Hackathon",
        description: "Offline AI mobility assistant concept for visually impaired users (Kaggle Gemma 4 Good).",
        url: ""
      },
      {
        name: "Project Oasis (Blackspektro)",
        tag: "Internship",
        description: "Room Liveability Index device with ESP32 air/temp/humidity sensors, firmware, MQTT pipelines to Kernopy, and Fusion 360 enclosure.",
        url: ""
      },
      {
        name: "BT Arduino Car Controller",
        tag: "Mobile",
        description: "Android robot car controller app published on the Google Play Store with 1,000+ downloads.",
        url: ""
      },
      {
        name: "QuizBot (Quizly)",
        tag: "Open source",
        description: "Interactive Telegram quiz bot powered by Google APIs and the Gemini API.",
        url: "https://github.com/ShahbazCoder1/QuizBot"
      },
      {
        name: "LoRa RC Controller & Tank",
        tag: "Hardware",
        description: "Custom long-range RC controller and tracked tank using Arduino and Reyax RYLR998.",
        url: "https://roboatticlab.com"
      },
      {
        name: "ESP32 Desktop Companion",
        tag: "Hardware",
        description: "3D-printed desk companion with XIAO ESP32-S3, servo, touch sensor, and reactive OLED eyes.",
        url: "https://www.instructables.com/member/Shahbaz%20Hashmi%20Ansari"
      },
      {
        name: "DIY Macropad",
        tag: "Hardware",
        description: "6-key native USB HID macropad with animated OLED eyes built on XIAO ESP32-S3.",
        url: "https://roboatticlab.com"
      },
      {
        name: "E-Ink PC Monitor",
        tag: "Hardware",
        description: "Glare-free desktop system stats monitor using XIAO ESP32-S3 and 1.54-inch e-paper.",
        url: "https://www.instructables.com/member/Shahbaz%20Hashmi%20Ansari"
      },
      {
        name: "AI Voice Controlled Car",
        tag: "Hardware",
        description: "Standalone ESP32-S3 voice-controlled robot car with OLED face and I2S mic.",
        url: "https://roboatticlab.com"
      },
      {
        name: "Portable Decibel Meter",
        tag: "Hardware",
        description: "Raspberry Pi Pico and INMP441 MicroPython sound level monitor.",
        url: "https://roboatticlab.com"
      },
      {
        name: "GPS Vehicle Tracker",
        tag: "Hardware",
        description: "Raspberry Pi Pico, SIM800L, and NEO-6M real-time SMS/Maps tracker in MicroPython.",
        url: "https://github.com/ShahbazCoder1/GPS-Vehicle-Tracker-using-Raspberry-Pi-Pico-MicroPython-Thonny-IDE"
      },
      {
        name: "DIY AI Pin",
        tag: "Hardware",
        description: "Wearable ESP32-S3 and Gemini voice assistant.",
        url: "https://roboatticlab.com"
      },
      {
        name: "FFT Audio Spectrum Visualizer",
        tag: "Hardware",
        description: "Arduino Uno and MAX7219 real-time music spectrum visualizer.",
        url: "https://roboatticlab.com"
      },
      {
        name: "DSA-Java Bootcamp Solutions",
        tag: "Open source",
        description: "Homework solutions from the 5-day SIT Techfrenzy Java DSA bootcamp.",
        url: "https://github.com/ShahbazCoder1/DSA-Java-Bootcamp-SIT-Techfrenzy"
      }
    ]
  };

  function generateMarkdown(page) {
    if (page === "writing") {
      const years = Array.from(new Set(SITE.writing.map((w) => w.year))).sort((a, b) => Number(b) - Number(a));
      const lines = [
        "---",
        `title: Writing | ${SITE.name}`,
        `author: ${SITE.name}`,
        `source: /writing.md`,
        `llms: /llms.txt`,
        "---",
        "",
        "# Writing",
        "",
        "Hardware guides, build logs, and things I figured out the hard way.",
        ""
      ];
      for (const year of years) {
        lines.push(`## ${year}`, "");
        for (const item of SITE.writing.filter((w) => w.year === year)) {
          lines.push(`- [${item.title}](${item.url}) (${item.date}, ${item.source})`);
        }
        lines.push("");
      }
      lines.push(
        "## More guides",
        "",
        `- [All 30 guides on Instructables](${SITE.links.instructables}) (141,937+ views, 10+ featured)`,
        `- [All 28 projects on Hackster.io](${SITE.links.hackster}) (#314 community ranking)`,
        `- [roboattic Lab tutorials](${SITE.links.roboatticSite})`
      );
      return lines.join("\n");
    }

    if (page === "stuff") {
      const lines = [
        "---",
        `title: Stuff | ${SITE.name}`,
        `author: ${SITE.name}`,
        `source: /stuff.md`,
        `llms: /llms.txt`,
        "---",
        "",
        "# Stuff",
        "",
        "Things I've built. A couple of live products, solo hackathon wins, and a long tail of hardware experiments.",
        "",
        "## Featured",
        ""
      ];
      for (const item of SITE.featuredStuffPage) {
        lines.push(`### [${item.name}](${item.url}) \`${item.tag}\``);
        lines.push("", item.description, "");
      }
      lines.push("## More experiments", "");
      for (const item of SITE.moreExperiments) {
        const title = item.url ? `[${item.name}](${item.url})` : `**${item.name}**`;
        lines.push(`- ${title} (\`${item.tag}\`): ${item.description}`);
      }
      return lines.join("\n");
    }

    // Default: home (index.md)
    const lines = [
      "---",
      `name: ${SITE.name}`,
      `location: ${SITE.location}`,
      `github: ${SITE.links.github}`,
      `linkedin: ${SITE.links.linkedin}`,
      `email: ${SITE.email}`,
      `source: /index.md`,
      `llms: /llms.txt`,
      "---",
      "",
      `# ${SITE.name}`,
      "",
      `> ${SITE.tagline}`,
      "",
      SITE.bio,
      "",
      "## Story",
      ""
    ];
    for (const s of SITE.story) {
      lines.push(`- ${s.md}`);
    }
    lines.push("", "## Writing", "");
    for (const item of SITE.writing.filter((w) => w.featured).slice(0, 5)) {
      lines.push(`- [${item.title}](${item.url}) (${item.date})`);
    }
    lines.push("", "See all: [/writing.md](/writing.md)", "", "## Stuff", "");
    for (const item of SITE.featuredHomeStuff) {
      lines.push(`- **[${item.name}](${item.url})** (\`${item.tag}\`): ${item.description}`);
    }
    lines.push("", "See all: [/stuff.md](/stuff.md)", "", "## Links", "");
    lines.push(`- GitHub: ${SITE.links.github}`);
    lines.push(`- LinkedIn: ${SITE.links.linkedin}`);
    lines.push(`- X: ${SITE.links.x}`);
    lines.push(`- YouTube (roboattic Lab): ${SITE.links.youtubeRobo}`);
    lines.push(`- YouTube (Sketchware Expert): ${SITE.links.youtubeSketch}`);
    lines.push(`- Website (roboattic Lab): ${SITE.links.roboatticSite}`);
    lines.push(`- Website (Devloper.xyz): ${SITE.links.devloper}`);
    lines.push(`- VibeKode Studio: ${SITE.links.vibekode}`);
    lines.push(`- Meet: ${SITE.links.meet}`);
    lines.push(`- Instructables: ${SITE.links.instructables}`);
    lines.push(`- Hackster: ${SITE.links.hackster}`);
    lines.push(`- Email: mailto:${SITE.email}`);
    return lines.join("\n");
  }

  function generateLlmsTxt() {
    return [
      `# ${SITE.name}`,
      "",
      `> ${SITE.tagline} ${SITE.bio}`,
      "",
      "## Pages",
      "- [Home](/index.md): Overview, story, featured writing, and top projects",
      "- [Writing](/writing.md): Tutorials and build logs across roboattic Lab, Instructables, and Hackster",
      "- [Stuff](/stuff.md): Featured products, solo hackathon wins, and hardware experiments",
      "",
      "## Key Distinctions",
      "- Team: Led Team Grainz to the Smart India Hackathon (SIH) 2025 Grand Finale.",
      "- Solo: Built GazeConnect (Winner, Agentic AI Premier League by GDG Siliguri), TrackGuard DHR (1st Runner-up, GDG Siliguri Code For Communities: Toy Train Edition), and Make It Wearable Engineering Student Contest (Runner-up).",
      "",
      "## Profiles",
      `- GitHub: ${SITE.links.github}`,
      `- LinkedIn: ${SITE.links.linkedin}`,
      `- X: ${SITE.links.x}`,
      `- YouTube (roboattic Lab): ${SITE.links.youtubeRobo}`,
      `- YouTube (Sketchware Expert): ${SITE.links.youtubeSketch}`,
      `- Instructables: ${SITE.links.instructables} (30 guides, 141,937+ views, 10+ featured)`,
      `- Hackster: ${SITE.links.hackster} (28 projects, #314 community ranking)`,
      `- Email: ${SITE.email}`
    ].join("\n");
  }

  global.PORTFOLIO_DATA = SITE;
  global.generatePortfolioMarkdown = generateMarkdown;
  global.generatePortfolioLlmsTxt = generateLlmsTxt;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SITE, generateMarkdown, generateLlmsTxt };
  }
})(typeof window !== "undefined" ? window : globalThis);
