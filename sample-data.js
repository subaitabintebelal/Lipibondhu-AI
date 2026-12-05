/*
 * Lipibondhu AI (লিপিবন্ধু এআই) — Bilingual Sample Data & UI Dictionary
 * Static prototype only: all content, simulated processing outputs, and demo metrics
 * live here in English (en) and Bangla (bn).
 */

window.LIPIBONDHU_DATA = {
  shared: {
    brandMark: "লিপিবন্ধু",
    brailleTitle: "⠇⠊⠏⠊⠃⠝⠈⠮⠥",
    contactEmail: "",
    breakEvenPages: 625,
    sampleFileName: "Class9_Physics_Ch3.pdf",
    samplePageCount: 24,
    sampleBanglaParagraph:
      "ব্রেইল পদ্ধতি দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীদের পড়াশোনার একটি গুরুত্বপূর্ণ মাধ্যম। কিন্তু বাংলা ভাষায় ব্রেইল বই তৈরি করা সময়সাপেক্ষ এবং ব্যয়বহুল। সহজ প্রযুক্তি এই কাজকে দ্রুত ও সবার জন্য সহজলভ্য করতে পারে।",
    sampleHeadings: [
      { id: "h1", level: 1, text: "ব্রেইল ও শিক্ষা" },
      { id: "h2", level: 2, text: "চ্যালেঞ্জ" }
    ],
    sampleParagraphParts: {
      part1: "ব্রেইল পদ্ধতি দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীদের পড়াশোনার একটি গুরুত্বপূর্ণ মাধ্যম।",
      part2: "কিন্তু বাংলা ভাষায় ব্রেইল বই তৈরি করা সময়সাপেক্ষ এবং ব্যয়বহুল। সহজ প্রযুক্তি এই কাজকে দ্রুত ও সবার জন্য সহজলভ্য করতে পারে।"
    },
    flaggedWords: [
      {
        id: "fw1",
        target: "দৃষ্টিপ্রতিবন্ধী",
        ocrGuess: "দৃষ্টিপ্রতিবন্ধি",
        suggestedFix: "দৃষ্টিপ্রতিবন্ধী",
        mode: "fix",
        brailleCells: "⠙⠷⠯⠞⠊⠏⠗⠞⠊⠃⠝⠮⠊",
        brailleBreakdown: ["⠙", "⠷", "⠯", "⠞", "⠊", "⠏", "⠗", "⠞", "⠊", "⠃", "⠝", "⠮", "⠊"]
      },
      {
        id: "fw2",
        target: "গুরুত্বপূর্ণ",
        ocrGuess: "গুরুত্বপুর্ণ",
        suggestedFix: "গুরুত্বপূর্ণ",
        mode: "fix",
        brailleCells: "⠛⠥⠗⠥⠞⠞⠃⠏⠥⠗⠼",
        brailleBreakdown: ["⠛", "⠥", "⠗", "⠥", "⠞", "⠞", "⠃", "⠏", "⠥", "⠗", "⠼"]
      },
      {
        id: "fw3",
        target: "প্রযুক্তি",
        ocrGuess: "প্রযুক্তি",
        suggestedFix: null,
        mode: "confirm",
        brailleCells: "⠏⠗⠽⠥⠅⠞⠊",
        brailleBreakdown: ["⠏", "⠗", "⠽", "⠥", "⠅", "⠞", "⠊"]
      }
    ],
    illustrativeBrailleOutput: {
      dots: [
        "⠇⠊⠏⠊⠃⠝⠈⠮⠥ ⠁⠊",
        "⠃⠗⠑⠊⠇ ⠊ ⠎⠊⠅⠯⠁",
        "⠃⠗⠑⠊⠇ ⠏⠙⠮⠞⠊ ⠙⠷⠯⠞⠊⠏⠗⠞⠊⠃⠝⠮⠊ ⠎⠊⠅⠯⠁⠗⠞⠮⠊⠙⠑⠗",
        "⠏⠧⠁⠎⠕⠝⠁⠗ ⠑⠅⠞⠊ ⠛⠥⠗⠥⠞⠞⠃⠏⠥⠗⠼ ⠍⠁⠮⠽⠍",
        "⠉⠽⠁⠇⠑⠝⠚",
        "⠅⠊⠝⠞⠥ ⠃⠁⠝⠛⠇⠁ ⠧⠁⠯⠁⠽ ⠃⠗⠑⠊⠇ ⠃⠊ ⠞⠊⠗⠊ ⠅⠗⠁",
        "⠎⠍⠽⠎⠁⠏⠑⠅⠯ ⠑⠃⠝ ⠃⠽⠽⠃⠓⠥⠇",
        "⠎⠓⠚ ⠏⠗⠽⠥⠅⠞⠊ ⠑⠊ ⠅⠁⠚⠅⠑ ⠙⠗⠥⠞ ⠅⠗⠞⠑ ⠏⠁⠗⠑"
      ],
      plainMapping: [
        "লিপিবন্ধু এআই (.brf নমুনা)",
        "শিরোনাম ১: ব্রেইল ও শিক্ষা",
        "ব্রেইল পদ্ধতি দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীদের",
        "পড়াশোনার একটি গুরুত্বপূর্ণ মাধ্যম।",
        "শিরোনাম ২: চ্যালেঞ্জ",
        "কিন্তু বাংলা ভাষায় ব্রেইল বই তৈরি করা",
        "সময়সাপেক্ষ এবং ব্যয়বহুল।",
        "সহজ প্রযুক্তি এই কাজকে দ্রুত করতে পারে।"
      ]
    },
    audioWaveform: [28, 46, 72, 54, 88, 63, 40, 76, 92, 58, 45, 81, 69, 34, 62, 85, 50, 74, 90, 48, 66, 78, 42, 56],
    audioDurationSec: 42,
    audioSections: [
      { id: "sec1", timeSec: 0, labelEn: "Heading 1: Braille and Education", labelBn: "শিরোনাম ১: ব্রেইল ও শিক্ষা" },
      { id: "sec2", timeSec: 12, labelEn: "Paragraph part 1: Learning medium", labelBn: "অনুচ্ছেদ ১: পড়াশোনার মাধ্যম" },
      { id: "sec3", timeSec: 24, labelEn: "Heading 2: Challenge & technology", labelBn: "শিরোনাম ২: চ্যালেঞ্জ ও প্রযুক্তি" }
    ],
    impactBaseline: {
      pagesConverted: 0,
      todayPages: 0,
      pilotGoalPages: 600,
      todayInstitutions: 0,
      pilotGoalInstitutions: 3
    },
    demoAccounts: {
      institution: {
        name: "Tariq Rahman (Demo)",
        org: "Dhaka Braille Resource Unit (Demo)",
        email: "institution.demo@example.org",
        pass: "DemoPass123"
      },
      student: {
        name: "Nadia Islam (Demo)",
        org: "",
        email: "student.demo@example.org",
        pass: "DemoPass123"
      }
    }
  },

  en: {
    langName: "English",
    langToggleLabel: "বাংলা",
    langToggleAria: "Switch language to Bangla",
    brandName: "Lipibondhu AI",
    brandSub: "লিপিবন্ধু এআই",
    banner: "Prototype: demo data, processing is simulated.",
    skipLink: "Skip to main content",
    menuOpenLabel: "Menu",
    menuCloseLabel: "Close",

    nav: {
      home: "Home",
      workspace: "Workspace",
      library: "Student Library",
      howItWorks: "How It Works",
      pricing: "Pricing",
      impact: "Impact",
      institutions: "For Institutions",
      about: "About",
      contact: "Contact",
      auth: "Log in / Sign up",
      tryPrototype: "Try the prototype"
    },

    controls: {
      settingsBtn: "Settings",
      textSizeGroup: "Text size",
      textSmall: "A-",
      textMedium: "A",
      textLarge: "A+",
      textSmallAria: "Standard text size (16px)",
      textMediumAria: "Comfortable text size",
      textLargeAria: "Large text size",
      highContrast: "High contrast",
      highContrastAria: "Toggle high contrast mode",
      voiceButton: "Voice control (simulated)",
      voiceShort: "Voice",
      voiceBadge: "Planned",
      voiceShortcutHint: "Alt+Shift+V",
      signedInTemplate: "Signed in as {name}, {role} (demo)",
      roleInstitution: "Institution",
      roleStudent: "Student",
      logoutBtn: "Log out"
    },

    toasts: {
      simulated: "Demo: simulated",
      downloadSimulated: "Demo: download simulated",
      languageSwitched: "Language switched to English",
      contrastOn: "High contrast enabled",
      contrastOff: "High contrast disabled",
      textSizeChanged: "Text size updated",
      wordAccepted: "Flagged word reviewed",
      wordEdited: "Correction saved",
      audioCheckedOn: "Audio marked as checked",
      audioCheckedOff: "Audio check cleared",
      published: "Published to Student Library. Impact count updated.",
      pilotSubmitted: "Demo: pilot request recorded locally (nothing sent).",
      contactNotSent: "Demo: message not sent",
      signedIn: "Signed in (demo)",
      signedOut: "Signed out"
    },

    pageTitles: {
      home: "Lipibondhu AI — Every Bangla page, accessible to everyone",
      workspace: "Institution Workspace — Lipibondhu AI",
      library: "Student Library — Lipibondhu AI",
      pricing: "Pricing — Lipibondhu AI",
      howItWorks: "How It Works — Lipibondhu AI",
      impact: "Impact: faster access to study material, measured — Lipibondhu AI",
      institutions: "For Institutions — Lipibondhu AI",
      about: "About — Lipibondhu AI",
      contact: "Contact Us — Lipibondhu AI",
      auth: "Log in or Sign up — Lipibondhu AI"
    },

    hero: {
      eyebrow: "Assistive Education Technology · SDG 4.5",
      brailleTitleSr: "Title in Braille: ⠇⠊⠏⠊⠃⠝⠈⠮⠥",
      lensAria: "Braille lens. Use arrow keys or drag to move it over the title.",
      hintEn: "Drag or use arrow keys on the red lens to reveal Braille over লিপিবন্ধু.",
      hintBn: "ব্রেইল দেখতে লাল লেন্সটি টেনে আনুন বা তীর চিহ্ন (Arrow) ব্যবহার করুন।",
      headline: "Every Bangla page, accessible to everyone.",
      platformIntro:
        "Lipibondhu AI is an AI platform that turns Bangla documents into Braille-ready files, audio and screen-reader text.",
      supporting:
        "Upload a Bangla document. Review the text. Get Braille-ready files for institutions, and audio and accessible text for students.",
      roleInstitutionTitle: "I'm an institution",
      roleInstitutionDesc: "Braille units, universities, NGOs, publishers — convert, review, and publish.",
      roleInstitutionOutputs: "3 outputs: Braille (.brf) · Audio · Accessible text",
      roleStudentTitle: "I'm a blind or low-vision student",
      roleStudentDesc: "Free Student Library — listen to audio and read screen-reader-ready Bangla text.",
      roleStudentOutputs: "2 free outputs: Audio · Accessible text (no Braille)",
      secondaryLink: "See how it works"
    },

    problem: {
      eyebrow: "Why this matters",
      heading: "Why it matters",
      statements: [
        {
          text: "Braille books take 3 to 4 months to publish.",
          source: "IFLA, 2019"
        },
        {
          text: "Most books have no Braille edition.",
          source: "Financial Express, 2026"
        },
        {
          text: "Volunteers have retyped pages by hand.",
          source: "Banglanews24, 2013"
        },
        {
          text: "Braille has to be written backwards to make it readable.",
          source: "CDD Braille Production Unit"
        }
      ],
      closingSentence:
        "Preparing Bangla text for Braille is manual work, and no automated, human-reviewed service covers documents beyond textbooks."
    },

    outputsSection: {
      eyebrow: "How one upload works",
      heading: "One upload, a person in the loop, the right outputs for each user.",
      items: [
        {
          badge: "Step 1 · Input",
          title: "One document goes in",
          helps: "Upload a printed Bangla PDF once, whether textbooks, exam papers, university handouts or workplace guides.",
          note: "Supports documents beyond textbooks"
        },
        {
          badge: "Step 2 · Human review",
          title: "A person stays in the loop",
          helps: "Staff review flagged low-confidence words before Braille conversion, and check the audio before publishing.",
          note: "Human accuracy check before release"
        },
        {
          badge: "Step 3 · Outputs",
          title: "The right outputs for each user",
          helps: "Institutions receive Braille-ready files, Audio and Accessible text. Students receive audio and accessible text.",
          note: "Students never receive Braille files in the library"
        }
      ]
    },

    sdgSection: {
      badge: "SDG 4 · Target 4.5",
      heading: "SDG 4, target 4.5: equal access to education for persons with disabilities.",
      body: "Lipibondhu AI supports eliminating disparities in education and ensuring equal access to all levels of education and vocational training for persons with disabilities.",
      ctaContact: "Contact our team"
    },

    footer: {
      tagline: "Every Bangla page, accessible to everyone.",
      prototypeNote: "Static competition prototype. Demo data only; no backend, OCR, Braille engine, or speech API is active.",
      copyright: "Lipibondhu AI · team \"three braincells\" · BRAC University · SDG 4.5"
    },

    auth: {
      title: "Sign in to Lipibondhu AI",
      subtitle: "Simulated access for the prototype. Choose Institution or Student to continue.",
      safetyNote: "Demo only: nothing is sent or stored. Do not enter a real password.",
      redirectNotice: "Please sign in as an institution to open the workspace.",
      tabs: {
        login: "Log in",
        signup: "Sign up"
      },
      roleLegend: "Select your role",
      roles: {
        institution: "Institution (Braille unit, NGO, university, school, publisher, employer)",
        student: "Blind or low-vision student / reader"
      },
      fields: {
        name: "Full name",
        org: "Organization / Institution",
        email: "Email address",
        password: "Password (at least 8 characters)",
        confirmPassword: "Confirm password"
      },
      showPassword: "Show",
      hidePassword: "Hide",
      demoBtnInstitution: "Use demo Institution account",
      demoBtnStudent: "Use demo Student account",
      submitLogin: "Log in (demo)",
      submitSignup: "Create account (demo)",
      errorSummaryHeading: "Please fix the following before continuing:",
      errors: {
        nameRequired: "Please enter your full name.",
        orgRequired: "Please enter your organization name.",
        emailInvalid: "Please enter a valid email address.",
        passwordLength: "Password must be at least 8 characters.",
        passwordMismatch: "Passwords do not match."
      }
    },

    workspace: {
      title: "Institution Workspace",
      subtitle: "Upload a printed Bangla PDF, review flagged words, and publish.",
      stepperAria: "Institution conversion steps",
      compactStepTemplate: "Step {num} of 5: {label}",
      prevStepBtn: "Previous",
      nextStepBtn: "Next",
      stepsNav: {
        upload: "1. Upload",
        processing: "2. Processing",
        review: "3. Review",
        convert: "4. Convert",
        publish: "5. Publish"
      },
      loadedFileBadge: "Active file:",
      noFileBadge: "No file loaded yet",

      guard: {
        blockedTitle: "Institution access only",
        blockedDesc:
          "You are currently signed in as a Student. Only Institution staff can open the document conversion workspace. You can read and listen to all published materials for free in the Student Library.",
        goLibraryBtn: "Go to Student Library",
        switchInstBtn: "Log in as an institution"
      },

      upload: {
        heading: "Upload a Bangla document",
        dropTitle: "Drop your Bangla PDF here, or load the sample file",
        dropDesc: "Keyboard accessible: activate the button below to load the demo Physics chapter.",
        loadSampleBtn: "Load sample file (Class9_Physics_Ch3.pdf)",
        sampleChipText: "Class9_Physics_Ch3.pdf, 24 pages",
        removeSampleBtn: "Clear file",
        outputsHeading: "Outputs prepared from this single upload",
        outputChips: ["Braille (.brf)", "Audio", "Accessible text"],
        helperNote: "Works best on clean printed Bangla.",
        convertBtn: "Convert",
        convertDisabledHint: "Load the sample file first to enable Convert."
      },

      processing: {
        heading: "Processing document (simulated)",
        sub: "Simulated pipeline preview — no real OCR or conversion runs in this prototype.",
        stages: [
          { key: "read", title: "Reading page", desc: "Detecting Bangla layout and page blocks..." },
          { key: "clean", title: "Cleaning text", desc: "Normalizing Unicode characters and flagging uncertain words..." },
          { key: "prepare", title: "Preparing review", desc: "Building split-view review workspace and heading outline..." }
        ],
        progressLabel: "Simulated progress"
      },

      review: {
        heading: "Human-in-the-loop review",
        sub: "Verify flagged low-confidence Bangla words before generating Braille, audio, and accessible text.",
        progressTemplate: "{done} of {total} flagged words reviewed",
        legendTitle: "Confidence legend",
        legendItems: [
          { kind: "heading", label: "Detected heading (H1 / H2)" },
          { kind: "fix", label: "Suggested spelling fix" },
          { kind: "confirm", label: "Confirm-only check" },
          { kind: "reviewed", label: "Reviewed by person" }
        ],
        tabScan: "Scan",
        tabText: "Text",
        scannedPaneTitle: "Scanned page preview (CSS placeholder)",
        scannedPageMeta: "Page 1 of 24 · Clean printed Bangla",
        editorPaneTitle: "Editable Bangla text",
        editorLabel: "Reviewed Bangla paragraph",
        detectedHeadingsTitle: "Detected headings",
        heading1Badge: "Heading 1",
        heading2Badge: "Heading 2",
        flaggedTitle: "Flagged low-confidence words",
        ocrGuessLabel: "OCR guess:",
        suggestedFixLabel: "Suggested fix:",
        confirmOnlyLabel: "No spelling change suggested — confirm word is correct.",
        acceptBtn: "Accept",
        confirmBtn: "Confirm",
        editBtn: "Edit",
        saveEditBtn: "Save",
        cancelEditBtn: "Cancel",
        reviewedBadge: "Reviewed",
        brailleStripTitle: "Braille cell preview for selected word",
        brailleStripDefault: "Tap, hover, or focus any flagged word above to inspect its Braille cells.",
        illustrativeTag: "Illustrative, not verified",
        looksGoodBtn: "Looks good, convert",
        looksGoodHint: "Review all 3 flagged words to continue.",
        backToUploadBtn: "Back to Upload"
      },

      convert: {
        heading: "Converted outputs (Institution view)",
        reviewSummaryTemplate: "{done} of {total} flagged words reviewed by a person.",
        brailleCard: {
          title: "Braille-ready file",
          audienceTag: "Institutions only",
          fileBadge: ".brf",
          tag: "Illustrative, not verified",
          toggleDots: "Dots",
          toggleText: "Text",
          downloadBtn: "Download Braille file"
        },
        audioCard: {
          title: "Audio output",
          prompt: "Listen before publishing",
          audienceTag: "Institutions & Students",
          downloadBtn: "Download audio"
        },
        accessibleCard: {
          title: "Accessible text output",
          audienceTag: "Institutions & Students",
          downloadBtn: "Download accessible text"
        },
        proceedPublishBtn: "Proceed to Publish",
        backToReviewBtn: "Back to Review"
      },

      publish: {
        heading: "Publish to Student Library",
        sub: "Before students can read or listen, a person must confirm the audio has been checked.",
        gateTitle: "Human audio approval gate",
        gateDesc: "Simulates a staff member listening through and approving the audio quality. Students receive Audio and Accessible text only — never Braille.",
        markCheckedBtn: "Mark audio as checked",
        markedCheckedLabel: "Audio checked by staff",
        publishBtn: "Publish to Student Library",
        publishDisabledHint: "Press 'Mark audio as checked' above to enable publishing.",
        successTitle: "Published to the Student Library",
        successDesc: "Class9_Physics_Ch3.pdf (24 pages) is now available in the free Student Library with Audio and Accessible text. The Impact dashboard counter increased by 24 pages.",
        viewLibraryBtn: "Open Student Library",
        viewImpactBtn: "View Impact Dashboard",
        convertAnotherBtn: "Convert another document"
      }
    },

    audioPlayer: {
      label: "Simulated audio",
      noAudioNote: "Silent simulated player (no audio file or speech API)",
      play: "Play",
      pause: "Pause",
      prevSection: "Previous section",
      nextSection: "Next section",
      speedLabel: "Playback speed",
      sectionLabel: "Current section:"
    },

    accessibleText: {
      outlineTitle: "Heading outline",
      readingOrderTitle: "Reading order",
      imageSectionTitle: "Sample figure & alt text",
      imageAltText: "Simple tactile diagram showing one Bangla page splitting into Braille dots for institutions, and audio waves plus structured text for students.",
      imageSvgCaption: "Alt text attached to SVG via role=\"img\" and aria-label",
      previewTitle: "Screen reader preview (simulated)",
      previewHint: "Highlights lines in sequence to show what a screen reader announces. Silent in this prototype.",
      playPreviewBtn: "Play preview",
      stopPreviewBtn: "Stop preview",
      prefixes: {
        h1: "Heading level 1:",
        h2: "Heading level 2:",
        p: "Paragraph:",
        img: "Image:"
      }
    },

    library: {
      title: "Student Library",
      subtitle: "Free Audio and Accessible text for blind and low-vision students and workers. Braille files are never shown here.",
      freeBadge: "Free for blind & low-vision users · Audio & Accessible text only",
      studentPreviewBadge: "Student view preview (signed in as institution)",
      publishedBadge: "Newly published by institution",
      fictionalBadge: "Fictional sample",
      openDocBtn: "Open document",
      backToListBtn: "Back to Student Library",
      outputsLabel: "Available formats:",
      formatAudio: "Audio",
      formatText: "Accessible text",
      documents: [
        {
          id: "doc-1",
          isFictionalSample: false,
          title: "Braille and Education — Introductory Chapter",
          titleAlt: "ব্রেইল ও শিক্ষা — পরিচিতি অধ্যায়",
          sourceTag: "Core sample document",
          pages: 12,
          duration: "0:42",
          summary: "Covers the importance of Braille in education and why technology can make Bangla books faster to produce.",
          headings: [
            { id: "h1", level: 1, text: "ব্রেইল ও শিক্ষা" },
            { id: "h2", level: 2, text: "চ্যালেঞ্জ" }
          ],
          blocks: [
            { type: "h1", text: "ব্রেইল ও শিক্ষা" },
            { type: "p", text: "ব্রেইল পদ্ধতি দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীদের পড়াশোনার একটি গুরুত্বপূর্ণ মাধ্যম।" },
            { type: "h2", text: "চ্যালেঞ্জ" },
            { type: "p", text: "কিন্তু বাংলা ভাষায় ব্রেইল বই তৈরি করা সময়সাপেক্ষ এবং ব্যয়বহুল। সহজ প্রযুক্তি এই কাজকে দ্রুত ও সবার জন্য সহজলভ্য করতে পারে।" },
            { type: "img", text: "Simple tactile diagram showing one Bangla page splitting into Braille dots for institutions, and audio waves plus structured text for students." }
          ]
        },
        {
          id: "doc-2",
          isFictionalSample: true,
          title: "University Exam Guidelines (Fictional Sample)",
          titleAlt: "বিশ্ববিদ্যালয় পরীক্ষার নির্দেশিকা (কাল্পনিক নমুনা)",
          sourceTag: "Fictional sample",
          pages: 6,
          duration: "0:30",
          summary: "Short fictional sample showing how exam instructions appear in Audio and Accessible text.",
          headings: [
            { id: "d2h1", level: 1, text: "পরীক্ষার সাধারণ নিয়মাবলী" },
            { id: "d2h2", level: 2, text: "অতিরিক্ত সময় ও শ্রুতিলেখক" }
          ],
          blocks: [
            { type: "h1", text: "পরীক্ষার সাধারণ নিয়মাবলী" },
            { type: "p", text: "সকল পরীক্ষার্থীকে পরীক্ষা শুরুর ত্রিশ মিনিট আগে কেন্দ্রে উপস্থিত থাকতে হবে। এটি একটি কাল্পনিক নমুনা।" },
            { type: "h2", text: "অতিরিক্ত সময় ও শ্রুতিলেখক" },
            { type: "p", text: "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীরা বিশ্ববিদ্যালয়ের নিয়ম অনুযায়ী অতিরিক্ত সময় এবং প্রবেশগম্য ডিজিটাল কপি পাবেন।" },
            { type: "img", text: "Simple tactile diagram showing one Bangla page splitting into Braille dots for institutions, and audio waves plus structured text for students." }
          ]
        },
        {
          id: "doc-3",
          isFictionalSample: true,
          title: "Workplace Onboarding Handbook (Fictional Sample)",
          titleAlt: "কর্মক্ষেত্র পরিচিতি সহায়িকা (কাল্পনিক নমুনা)",
          sourceTag: "Fictional sample",
          pages: 10,
          duration: "0:36",
          summary: "Short fictional sample demonstrating workplace documents converted for visually impaired employees.",
          headings: [
            { id: "d3h1", level: 1, text: "অফিস নিরাপত্তা ও যোগাযোগ" },
            { id: "d3h2", level: 2, text: "সহায়ক প্রযুক্তি সহায়তা" }
          ],
          blocks: [
            { type: "h1", text: "অফিস নিরাপত্তা ও যোগাযোগ" },
            { type: "p", text: "প্রতিটি কর্মীর জন্য জরুরি নির্গমন পথ এবং অভ্যন্তরীণ নীতিমালা সহজপাঠ্য ফরম্যাটে দেওয়া হয়েছে। এটি একটি কাল্পনিক নমুনা।" },
            { type: "h2", text: "সহায়ক প্রযুক্তি সহায়তা" },
            { type: "p", text: "স্ক্রিন রিডার উপযোগী নথি ও অডিও সংস্করণ কর্মক্ষেত্রের সকল প্রশিক্ষণ উপকরণে যুক্ত থাকবে।" },
            { type: "img", text: "Simple tactile diagram showing one Bangla page splitting into Braille dots for institutions, and audio waves plus structured text for students." }
          ]
        }
      ],
      publishedDocTemplate: {
        id: "doc-published",
        isFictionalSample: false,
        title: "Class 9 Physics — Chapter 3 (Published from Workspace)",
        titleAlt: "নবম শ্রেণির পদার্থবিজ্ঞান — অধ্যায় ৩ (Class9_Physics_Ch3.pdf)",
        sourceTag: "Published in this session",
        pages: 24,
        duration: "0:42",
        summary: "Published from the Institution Workspace after human text review and simulated audio check."
      }
    },

    pricing: {
      title: "Pricing",
      subtitle: "Built so institutional conversion fees fund free reading access for students.",
      assumptionTag: "Assumption, to be measured in the build phase",
      tiers: [
        {
          audience: "Pilot Partners",
          status: "First 100 pages free",
          desc: "For initial Braille production units, NGOs, and universities validating printed Bangla workflows.",
          includes: [
            "First 100 pages free for pilot partners",
            "Braille-ready files (.brf), Audio, and Accessible text",
            "Human-in-the-loop review workspace"
          ],
          cta: "Select pilot offer (demo)",
          actionType: "demo-toast"
        },
        {
          audience: "Pay-per-page",
          status: "Tk 15 per page",
          desc: "Institutions pay Tk 15 per page, covering the Braille-ready file, audio and accessible text.",
          includes: [
            "Institutions pay Tk 15 per page, covering the Braille-ready file, audio and accessible text.",
            "No minimum monthly commitment",
            "Publish audio & accessible text to Student Library"
          ],
          cta: "Select per-page (demo)",
          actionType: "demo-toast"
        },
        {
          audience: "Monthly Institution Plan",
          status: "About Tk 5,000 / month",
          desc: "Up to 400 pages per month (about Tk 12.50 a page) for active production teams.",
          includes: [
            "Up to 400 pages per month (Tk 12.50 a page)",
            "Sponsored access options available via funders",
            "Path to scale: Braille units and NGOs, then universities and schools, then publishers"
          ],
          cta: "Select monthly plan (demo)",
          actionType: "demo-toast"
        },
        {
          audience: "Blind and low-vision students",
          status: "Free",
          desc: "Students read free through the Student Library — supported by institutional fees and sponsors.",
          includes: [
            "Unlimited free access to the Student Library",
            "Human-checked audio & screen-reader-ready Bangla text",
            "No Braille files or paywalls in the student library"
          ],
          cta: "Open Student Library",
          actionType: "library"
        }
      ],
      assumptionLine: "Institutions will pay about Tk 15 per page; review takes about 8 minutes per page.",
      pathToScale:
        "Path to scale: Braille units and NGOs, then universities and schools, then publishers, funded by per-page fees, subscriptions and sponsored access.",
      sourcesLine: "Sources: Bikroy listing (Bangla typing, Tk 15 to 35 per page), Payscale 2026, Google Cloud pricing."
    },

    howItWorks: {
      title: "How Lipibondhu AI is planned to work",
      subtitle: "Six planned pipeline stages for the build phase. Nothing on this diagram runs live in this static prototype.",
      plannedBadge: "Planned for build phase",
      stages: [
        { id: "in", label: "Input", desc: "Printed Bangla PDF or scan" },
        { id: "ocr", label: "OCR", desc: "Bangla character & layout recognition" },
        { id: "ai", label: "AI Cleanup", desc: "Unicode normalization & confidence flagging" },
        { id: "hr", label: "Human review", desc: "Person verifies flagged words & headings" },
        { id: "br", label: "Rule-based Braille", desc: "Bangla Braille rules to .brf" },
        { id: "out", label: "Audio & Accessible text", desc: "Checked audio & structured text for students" }
      ],
      limitsTitle: "Current limits & honest scope",
      limits: [
        "Works best on clean printed Bangla.",
        "Handwriting, complex multi-column tables, and advanced mathematical notation are out of scope at first.",
        "Bangla conjunct letters (যুক্তাক্ষর) are the hardest part for OCR, so character and word accuracy will be measured and reported transparently during pilot testing."
      ],
      gapTitle: "What exists today and where the gap is",
      gapColWho: "Who",
      gapColWhat: "What they do",
      gapColGap: "Gap",
      gapRows: [
        {
          who: "NCTB and a2i",
          what: "Braille and talking books for textbooks",
          gap: "Textbooks only; delays reported; private schools not entitled to government textbooks"
        },
        {
          who: "CDD Braille Production Unit",
          what: "Braille production in Bangla and English",
          gap: "Capacity limited by manual preparation"
        },
        {
          who: "BERDO, Assistants for Blind Children, Sporsho Braille Corner",
          what: "Braille books and presses",
          gap: "Small catalogs"
        },
        {
          who: "Research tools (university theses, Braille-to-text translators)",
          what: "Braille to text or voice prototypes",
          gap: "Mostly academic, not a service for institutions"
        },
        {
          who: "Bangla OCR and speech tools (Borno OCR, BanglaOCR, Katha)",
          what: "General OCR and speech",
          gap: "Not a Braille production workflow"
        }
      ],
      gapSummary: "No automated, human-reviewed service for reference books, exam papers, university material and employer documents."
    },

    impact: {
      title: "Impact: faster access to study material, measured",
      subtitle: "Pilot goals (assumptions), not results.",
      demoTag: "Demo data",
      pilotGoalTag: "Pilot goal",
      liveCounterLabel: "Pages converted (demo)",
      liveCounterNote: "Starts at 0 and rises by 24 after publishing in the Institution Workspace.",
      tableColIndicator: "Indicator",
      tableColToday: "Today",
      tableColGoal: "Pilot goal",
      goalRows: [
        {
          indicator: "Time to prepare one page",
          today: "Manual typing and proofreading: to be measured",
          goal: "About 8 minutes per page (assumption)"
        },
        {
          indicator: "Pages converted a month",
          today: "0",
          goal: "600"
        },
        {
          indicator: "Institutions served",
          today: "0",
          goal: "3"
        },
        {
          indicator: "Students reached",
          today: "0",
          goal: "To be set with partners"
        },
        {
          indicator: "Partners willing to pay after free pages",
          today: "n/a",
          goal: "2 of 3"
        },
        {
          indicator: "OCR accuracy on partner's document",
          today: "n/a",
          goal: "Measure and report"
        }
      ],
      chartTitle: "Today vs. Pilot goal",
      chartPagesLabel: "Pages converted / month",
      chartInstLabel: "Institutions served",
      chartTodayLegend: "Today",
      chartGoalLegend: "Pilot goal",
      sdgBadge: "SDG 4 · Target 4.5",
      sdgLine: "SDG 4, target 4.5: equal access to education for persons with disabilities."
    },

    institutions: {
      title: "For Institutions",
      subtitle: "Partner with us during the pilot phase to test printed Bangla workflows beyond textbooks.",
      segmentsTitle: "Customer rollout",
      segments: [
        {
          stage: "First customers",
          name: "Braille production units and NGOs",
          desc: "Organizations that convert documents by hand today."
        },
        {
          stage: "Next",
          name: "Universities",
          desc: "Universities with visually impaired students needing course packs and exam notices."
        },
        {
          stage: "Later",
          name: "Schools, publishers, and employers",
          desc: "Supplementary materials, accessible editions, and workplace handbooks."
        }
      ],
      formTitle: "Request a pilot",
      formSubtitle: "Simulated form — submitting shows a confirmation toast and sends nothing over a network.",
      fields: {
        name: "Your name",
        org: "Organization / Institution",
        email: "Email address",
        message: "What Bangla documents do you need converted?"
      },
      errors: {
        nameRequired: "Please enter your name.",
        orgRequired: "Please enter your organization name.",
        emailRequired: "Please enter a valid email address.",
        messageRequired: "Please describe your documents briefly."
      },
      submitBtn: "Request pilot (demo)",
      submittedNotice: "Demo confirmation: your pilot request was validated locally. Nothing was transmitted."
    },

    about: {
      title: "About Lipibondhu AI",
      subtitle: "Bridging manual Bangla Braille bottlenecks and everyday accessible reading.",
      problemTitle: "The problem & root cause",
      problemBody:
        "Across Bangladesh, visually impaired learners still wait months for Braille textbooks while reference books, exam papers, university handouts, and workplace documents remain largely inaccessible. Preparing Bangla text for Braille is manual work, and no automated, human-reviewed service covers documents beyond textbooks.",
      sdgTitle: "SDG 4, Target 4.5",
      sdgBody: "SDG 4, target 4.5: equal access to education for persons with disabilities.",
      roadmapTitle: "Roadmap",
      roadmap: [
        {
          phase: "Dec 11 to 20",
          desc: "Dec 11 to 20: build one working path: upload, review, Braille-ready file for institutions, audio and accessible text for students."
        },
        {
          phase: "Dec 21",
          desc: "Demo Day."
        },
        {
          phase: "Jan to Mar 2027",
          desc: "3-month pilot with 3 partners. Then NGOs and universities, followed by schools, publishers and funders."
        }
      ],
      teamTitle: "Team",
      teamName: "three braincells",
      teamInstitution: "BRAC University",
      teamTrack: "Edtech track · SDG 4.5",
      teamMembersLabel: "Team members",
      teamMembers: ["Ananna Deb", "Noshin Nawar", "Subaita Binte Belal"]
    },

    contact: {
      title: "Contact Us",
      subtitle: "Reach out about institutional pilots, accessibility feedback, or the prototype.",
      formTitle: "Send a message (demo)",
      formNote: "Simulated contact form — nothing is transmitted or stored.",
      fields: {
        name: "Your name",
        email: "Email address",
        roleType: "I am a",
        message: "Message"
      },
      roleOptions: [
        { value: "institution", label: "Institution" },
        { value: "student", label: "Student" },
        { value: "other", label: "Other" }
      ],
      errorSummaryHeading: "Please correct the highlighted fields:",
      errors: {
        nameRequired: "Please enter your name.",
        emailInvalid: "Please enter a valid email address.",
        messageRequired: "Please enter a message."
      },
      submitBtn: "Send message (demo)",
      submittedNotice: "Demo confirmation: message validated locally. Nothing was sent.",
      directEmailLabel: "Direct email:"
    },

    voice: {
      title: "Voice control (simulated)",
      note: "Voice recognition is planned for the build phase. This panel only simulates it.",
      watchDemoBtn: "Watch demo",
      closeBtn: "Close panel",
      transcriptLabel: "Simulated voice transcript",
      transcriptIdle: "Press 'Watch demo' or choose a command button below.",
      demoSteps: [
        "Listening (simulated)...",
        "Recognized command: \"go to library\"",
        "Opening Student Library..."
      ],
      commandsHeading: "Planned commands (click to simulate)",
      readPagePrefix: "Page summary (shown in panel only, no text-to-speech):",
      helpText:
        "Help: Use Tab to move between controls, Enter/Space to activate buttons, Alt+Shift+V (desktop) to open this voice panel, and Arrow keys to move the Braille lens on the home page.",
      commands: [
        { id: "go-library", label: "Go to library" },
        { id: "open-doc-1", label: "Open document one" },
        { id: "open-doc-2", label: "Open document two" },
        { id: "open-doc-3", label: "Open document three" },
        { id: "play", label: "Play" },
        { id: "pause", label: "Pause" },
        { id: "faster", label: "Faster" },
        { id: "slower", label: "Slower" },
        { id: "next-sec", label: "Next section" },
        { id: "prev-sec", label: "Previous section" },
        { id: "go-home", label: "Go home" },
        { id: "switch-bn", label: "Switch to Bangla" },
        { id: "switch-en", label: "Switch to English" },
        { id: "read-page", label: "Read this page" },
        { id: "help", label: "Help" }
      ]
    }
  },

  bn: {
    langName: "বাংলা",
    langToggleLabel: "English",
    langToggleAria: "ভাষা ইংরেজিতে পরিবর্তন করুন",
    brandName: "লিপিবন্ধু এআই",
    brandSub: "Lipibondhu AI",
    banner: "প্রোটোটাইপ: ডেমো ডেটা, প্রক্রিয়াকরণ অনুকরণ করা হয়েছে।",
    skipLink: "মূল বিষয়বস্তুতে যান",
    menuOpenLabel: "মেনু",
    menuCloseLabel: "বন্ধ করুন",

    nav: {
      home: "হোম",
      workspace: "ওয়ার্কস্পেস",
      library: "শিক্ষার্থী লাইব্রেরি",
      howItWorks: "কীভাবে কাজ করে",
      pricing: "মূল্যনীতি",
      impact: "প্রভাব",
      institutions: "প্রতিষ্ঠানের জন্য",
      about: "আমাদের সম্পর্কে",
      contact: "যোগাযোগ",
      auth: "লগ ইন / সাইন আপ",
      tryPrototype: "প্রোটোটাইপ দেখুন"
    },

    controls: {
      settingsBtn: "সেটিংস",
      textSizeGroup: "লেখার আকার",
      textSmall: "অ-",
      textMedium: "অ",
      textLarge: "অ+",
      textSmallAria: "স্বাভাবিক লেখার আকার",
      textMediumAria: "মাঝারি লেখার আকার",
      textLargeAria: "বড় লেখার আকার",
      highContrast: "উচ্চ বৈপরীত্য",
      highContrastAria: "উচ্চ বৈপরীত্য মোড চালু বা বন্ধ করুন",
      voiceButton: "ভয়েস কন্ট্রোল (অনুকরণ)",
      voiceShort: "ভয়েস",
      voiceBadge: "পরিকল্পিত",
      voiceShortcutHint: "Alt+Shift+V",
      signedInTemplate: "সাইন ইন: {name}, {role} (ডেমো)",
      roleInstitution: "প্রতিষ্ঠান",
      roleStudent: "শিক্ষার্থী",
      logoutBtn: "লগ আউট"
    },

    toasts: {
      simulated: "ডেমো: অনুকরণ করা হয়েছে",
      downloadSimulated: "ডেমো: ডাউনলোড অনুকরণ করা হয়েছে",
      languageSwitched: "ভাষা বাংলায় পরিবর্তন করা হয়েছে",
      contrastOn: "উচ্চ বৈপরীত্য চালু হয়েছে",
      contrastOff: "উচ্চ বৈপরীত্য বন্ধ হয়েছে",
      textSizeChanged: "লেখার আকার পরিবর্তন হয়েছে",
      wordAccepted: "চিহ্নিত শব্দটি যাচাই করা হয়েছে",
      wordEdited: "সংশোধন সংরক্ষণ করা হয়েছে",
      audioCheckedOn: "অডিও পরীক্ষিত হিসেবে চিহ্নিত হয়েছে",
      audioCheckedOff: "অডিও পরীক্ষা বাতিল করা হয়েছে",
      published: "শিক্ষার্থী লাইব্রেরিতে প্রকাশিত হয়েছে। প্রভাব গণনা হালনাগাদ হয়েছে।",
      pilotSubmitted: "ডেমো: পাইলট অনুরোধ স্থানীয়ভাবে সংরক্ষিত (কোনো তথ্য পাঠানো হয়নি)।",
      contactNotSent: "ডেমো: বার্তা পাঠানো হয়নি",
      signedIn: "সাইন ইন সম্পন্ন (ডেমো)",
      signedOut: "লগ আউট সম্পন্ন"
    },

    pageTitles: {
      home: "লিপিবন্ধু এআই — প্রতিটি বাংলা পৃষ্ঠা, সবার জন্য প্রবেশগম্য",
      workspace: "প্রতিষ্ঠান ওয়ার্কস্পেস — লিপিবন্ধু এআই",
      library: "শিক্ষার্থী লাইব্রেরি — লিপিবন্ধু এআই",
      pricing: "মূল্যনীতি — লিপিবন্ধু এআই",
      howItWorks: "কীভাবে কাজ করে — লিপিবন্ধু এআই",
      impact: "প্রভাব: শিক্ষাসামগ্রীতে দ্রুত প্রবেশাধিকার — লিপিবন্ধু এআই",
      institutions: "প্রতিষ্ঠানের জন্য — লিপিবন্ধু এআই",
      about: "আমাদের সম্পর্কে — লিপিবন্ধু এআই",
      contact: "যোগাযোগ — লিপিবন্ধু এআই",
      auth: "লগ ইন বা সাইন আপ — লিপিবন্ধু এআই"
    },

    hero: {
      eyebrow: "সহায়ক শিক্ষা প্রযুক্তি · এসডিজি ৪.৫",
      brailleTitleSr: "ব্রেইলে শিরোনাম: ⠇⠊⠏⠊⠃⠝⠈⠮⠥",
      lensAria: "ব্রেইল লেন্স। শিরোনামের ওপর সরাতে তীর চিহ্ন ব্যবহার করুন বা টেনে আনুন।",
      hintEn: "Drag or use arrow keys on the red lens to reveal Braille over লিপিবন্ধু.",
      hintBn: "ব্রেইল দেখতে লাল লেন্সটি টেনে আনুন বা তীর চিহ্ন (Arrow) ব্যবহার করুন।",
      headline: "প্রতিটি বাংলা পৃষ্ঠা, সবার জন্য প্রবেশগম্য।",
      platformIntro:
        "লিপিবন্ধু এআই একটি এআই প্ল্যাটফর্ম যা বাংলা নথিকে ব্রেইল-প্রস্তুত ফাইল, অডিও এবং স্ক্রিন-রিডার টেক্সটে রূপান্তর করে।",
      supporting:
        "একটি বাংলা নথি আপলোড করুন। লেখাটি যাচাই করুন। প্রতিষ্ঠানের জন্য ব্রেইল-প্রস্তুত ফাইল এবং শিক্ষার্থীদের জন্য অডিও ও সহজপাঠ্য লেখা পান।",
      roleInstitutionTitle: "আমি একটি প্রতিষ্ঠান",
      roleInstitutionDesc: "ব্রেইল ইউনিট, বিশ্ববিদ্যালয়, এনজিও, প্রকাশক — রূপান্তর, যাচাই ও প্রকাশ করুন।",
      roleInstitutionOutputs: "৩টি আউটপুট: ব্রেইল (.brf) · অডিও · সহজপাঠ্য লেখা",
      roleStudentTitle: "আমি একজন দৃষ্টিপ্রতিবন্ধী শিক্ষার্থী",
      roleStudentDesc: "বিনামূল্যে শিক্ষার্থী লাইব্রেরি — অডিও শুনুন এবং স্ক্রিন-রিডার উপযোগী বাংলা লেখা পড়ুন।",
      roleStudentOutputs: "২টি বিনামূল্যের আউটপুট: অডিও · সহজপাঠ্য লেখা (ব্রেইল নয়)",
      secondaryLink: "কীভাবে কাজ করে দেখুন"
    },

    problem: {
      eyebrow: "কেন এটি জরুরি",
      heading: "কেন এটি জরুরি",
      statements: [
        {
          text: "ব্রেইল বই প্রকাশ করতে ৩ থেকে ৪ মাস সময় লাগে।",
          source: "IFLA, 2019"
        },
        {
          text: "অধিকাংশ বইয়ের কোনো ব্রেইল সংস্করণ নেই।",
          source: "Financial Express, 2026"
        },
        {
          text: "স্বেচ্ছাসেবকেরা হাত দিয়ে পাতা পুনরায় টাইপ করেছেন।",
          source: "Banglanews24, 2013"
        },
        {
          text: "পড়ার উপযোগী করতে ব্রেইল উল্টো দিক থেকে লিখতে হয়।",
          source: "CDD Braille Production Unit"
        }
      ],
      closingSentence:
        "ব্রেইলের জন্য বাংলা লেখা প্রস্তুত করা হাতের কাজ, এবং পাঠ্যবইয়ের বাইরে কোনো স্বয়ংক্রিয় ও মানব-যাচাইকৃত সেবা নেই।"
    },

    outputsSection: {
      eyebrow: "একবার আপলোডের প্রক্রিয়া",
      heading: "একবার আপলোড, মানুষের যাচাই, প্রতিটি ব্যবহারকারীর জন্য সঠিক আউটপুট।",
      items: [
        {
          badge: "ধাপ ১ · ইনপুট",
          title: "একটি নথি জমা হয়",
          helps: "মুদ্রিত বাংলা পিডিএফ একবার আপলোড করুন — পাঠ্যবই, প্রশ্নপত্র, বিশ্ববিদ্যালয়ের হ্যান্ডআউট বা কর্মক্ষেত্রের নির্দেশিকা।",
          note: "পাঠ্যবইয়ের বাইরের নথিও সমর্থন করে"
        },
        {
          badge: "ধাপ ২ · মানব যাচাই",
          title: "মানুষের তত্ত্বাবধান থাকে",
          helps: "ব্রেইল রূপান্তরের আগে কর্মীরা কম আত্মবিশ্বাসের চিহ্নিত শব্দ যাচাই করেন এবং প্রকাশের আগে অডিও পরীক্ষা করেন।",
          note: "প্রকাশের আগে মানুষের নির্ভুলতা যাচাই"
        },
        {
          badge: "ধাপ ৩ · আউটপুট",
          title: "প্রতিটি ব্যবহারকারীর জন্য সঠিক আউটপুট",
          helps: "প্রতিষ্ঠান পায় ব্রেইল-প্রস্তুত ফাইল, অডিও ও সহজপাঠ্য লেখা। শিক্ষার্থীরা পায় অডিও ও সহজপাঠ্য লেখা।",
          note: "শিক্ষার্থী লাইব্রেরিতে কখনোই ব্রেইল ফাইল থাকে না"
        }
      ]
    },

    sdgSection: {
      badge: "এসডিজি ৪ · লক্ষ্যমাত্রা ৪.৫",
      heading: "এসডিজি ৪, লক্ষ্যমাত্রা ৪.৫: প্রতিবন্ধী ব্যক্তিদের জন্য শিক্ষায় সমান প্রবেশাধিকার।",
      body: "লিপিবন্ধু এআই শিক্ষায় বৈষম্য দূর করে প্রতিবন্ধী ব্যক্তিদের জন্য সকল স্তরের শিক্ষা ও বৃত্তিমূলক প্রশিক্ষণে সমান সুযোগ নিশ্চিত করতে সহায়তা করে।",
      ctaContact: "আমাদের সাথে যোগাযোগ করুন"
    },

    footer: {
      tagline: "প্রতিটি বাংলা পৃষ্ঠা, সবার জন্য প্রবেশগম্য।",
      prototypeNote: "স্ট্যাটিক প্রতিযোগিতা প্রোটোটাইপ। সব তথ্য ডেমো ডেটা; কোনো ব্যাকএন্ড, ওসিআর, ব্রেইল ইঞ্জিন বা স্পিচ এপিআই সক্রিয় নেই।",
      copyright: "লিপিবন্ধু এআই · দল \"three braincells\" · ব্র্যাক বিশ্ববিদ্যালয় · এসডিজি ৪.৫"
    },

    auth: {
      title: "লিপিবন্ধু এআই-তে সাইন ইন করুন",
      subtitle: "প্রোটোটাইপের জন্য অনুকৃত প্রবেশাধিকার। এগিয়ে যেতে প্রতিষ্ঠান বা শিক্ষার্থী নির্বাচন করুন।",
      safetyNote: "শুধুমাত্র ডেমো: কোনো তথ্য পাঠানো বা সংরক্ষণ করা হয় না। আসল পাসওয়ার্ড দেবেন না।",
      redirectNotice: "ওয়ার্কস্পেস খুলতে অনুগ্রহ করে প্রতিষ্ঠান হিসেবে সাইন ইন করুন।",
      tabs: {
        login: "লগ ইন",
        signup: "সাইন আপ"
      },
      roleLegend: "আপনার ভূমিকা নির্বাচন করুন",
      roles: {
        institution: "প্রতিষ্ঠান (ব্রেইল ইউনিট, এনজিও, বিশ্ববিদ্যালয়, স্কুল, প্রকাশক, নিয়োগকর্তা)",
        student: "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থী / পাঠক"
      },
      fields: {
        name: "পূর্ণ নাম",
        org: "প্রতিষ্ঠানের নাম",
        email: "ইমেইল ঠিকানা",
        password: "পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)",
        confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন"
      },
      showPassword: "দেখুন",
      hidePassword: "লুকান",
      demoBtnInstitution: "ডেমো প্রতিষ্ঠান অ্যাকাউন্ট ব্যবহার করুন",
      demoBtnStudent: "ডেমো শিক্ষার্থী অ্যাকাউন্ট ব্যবহার করুন",
      submitLogin: "লগ ইন (ডেমো)",
      submitSignup: "অ্যাকাউন্ট তৈরি করুন (ডেমো)",
      errorSummaryHeading: "এগিয়ে যাওয়ার আগে নিচের ত্রুটিগুলো ঠিক করুন:",
      errors: {
        nameRequired: "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।",
        orgRequired: "অনুগ্রহ করে প্রতিষ্ঠানের নাম লিখুন।",
        emailInvalid: "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।",
        passwordLength: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
        passwordMismatch: "পাসওয়ার্ড দুটি মিলছে না।"
      }
    },

    workspace: {
      title: "প্রতিষ্ঠান ওয়ার্কস্পেস",
      subtitle: "মুদ্রিত বাংলা পিডিএফ আপলোড করুন, চিহ্নিত শব্দ যাচাই করুন এবং প্রকাশ করুন।",
      stepperAria: "প্রতিষ্ঠান রূপান্তর ধাপসমূহ",
      compactStepTemplate: "ধাপ ৫-এর {num}: {label}",
      prevStepBtn: "পূর্ববর্তী",
      nextStepBtn: "পরবর্তী",
      stepsNav: {
        upload: "১. আপলোড",
        processing: "২. প্রক্রিয়াকরণ",
        review: "৩. যাচাই",
        convert: "৪. রূপান্তর",
        publish: "৫. প্রকাশ"
      },
      loadedFileBadge: "সক্রিয় ফাইল:",
      noFileBadge: "এখনো কোনো ফাইল লোড হয়নি",

      guard: {
        blockedTitle: "শুধুমাত্র প্রতিষ্ঠানের প্রবেশাধিকার",
        blockedDesc:
          "আপনি বর্তমানে শিক্ষার্থী হিসেবে সাইন ইন করেছেন। শুধুমাত্র প্রতিষ্ঠানের কর্মীরা রূপান্তর ওয়ার্কস্পেস খুলতে পারবেন। আপনি শিক্ষার্থী লাইব্রেরিতে বিনামূল্যে সকল প্রকাশিত উপকরণ পড়তে ও শুনতে পারবেন।",
        goLibraryBtn: "শিক্ষার্থী লাইব্রেরিতে যান",
        switchInstBtn: "প্রতিষ্ঠান হিসেবে লগ ইন করুন"
      },

      upload: {
        heading: "একটি বাংলা নথি আপলোড করুন",
        dropTitle: "আপনার বাংলা পিডিএফ এখানে ছেড়ে দিন, অথবা নমুনা ফাইল লোড করুন",
        dropDesc: "কীবোর্ড ব্যবহারযোগ্য: ডেমো পদার্থবিজ্ঞান অধ্যায় লোড করতে নিচের বোতামটি চাপুন।",
        loadSampleBtn: "নমুনা ফাইল লোড করুন (Class9_Physics_Ch3.pdf)",
        sampleChipText: "Class9_Physics_Ch3.pdf, ২৪ পৃষ্ঠা",
        removeSampleBtn: "ফাইল সরান",
        outputsHeading: "এই একটি আপলোড থেকে প্রস্তুতকৃত আউটপুট",
        outputChips: ["ব্রেইল (.brf)", "অডিও", "সহজপাঠ্য লেখা"],
        helperNote: "পরিষ্কার মুদ্রিত বাংলা লেখায় সবচেয়ে ভালো কাজ করে।",
        convertBtn: "রূপান্তর করুন",
        convertDisabledHint: "রূপান্তর সক্রিয় করতে প্রথমে নমুনা ফাইল লোড করুন।"
      },

      processing: {
        heading: "নথি প্রক্রিয়াকরণ চলছে (অনুকরণ)",
        sub: "অনুকৃত প্রক্রিয়া — এই প্রোটোটাইপে কোনো আসল ওসিআর বা রূপান্তর চলে না।",
        stages: [
          { key: "read", title: "পৃষ্ঠা পড়া হচ্ছে", desc: "বাংলা লেআউট ও পৃষ্ঠার অংশ শনাক্ত করা হচ্ছে..." },
          { key: "clean", title: "লেখা পরিষ্কার করা হচ্ছে", desc: "ইউনিকোড অক্ষর সাজানো ও অনিশ্চিত শব্দ চিহ্নিত করা হচ্ছে..." },
          { key: "prepare", title: "যাচাইয়ের জন্য প্রস্তুত করা হচ্ছে", desc: "বিভক্ত যাচাই স্ক্রিন ও শিরোনাম কাঠামো তৈরি হচ্ছে..." }
        ],
        progressLabel: "অনুকৃত অগ্রগতি"
      },

      review: {
        heading: "মানব-যাচাই ধাপ",
        sub: "ব্রেইল, অডিও ও সহজপাঠ্য লেখা তৈরির আগে কম আত্মবিশ্বাসের চিহ্নিত বাংলা শব্দগুলো যাচাই করুন।",
        progressTemplate: "{total}টি চিহ্নিত শব্দের মধ্যে {done}টি যাচাই হয়েছে",
        legendTitle: "চিহ্নিতকরণ নির্দেশিকা",
        legendItems: [
          { kind: "heading", label: "শনাক্তকৃত শিরোনাম (H1 / H2)" },
          { kind: "fix", label: "প্রস্তাবিত বানান সংশোধন" },
          { kind: "confirm", label: "শুধু নিশ্চিতকরণ" },
          { kind: "reviewed", label: "মানুষ কর্তৃক যাচাইকৃত" }
        ],
        tabScan: "স্ক্যান",
        tabText: "লেখা",
        scannedPaneTitle: "স্ক্যান করা পৃষ্ঠার প্রিভিউ (CSS নমুনা)",
        scannedPageMeta: "পৃষ্ঠা ১ / ২৪ · পরিষ্কার মুদ্রিত বাংলা",
        editorPaneTitle: "সম্পাদনাযোগ্য বাংলা লেখা",
        editorLabel: "যাচাইকৃত বাংলা অনুচ্ছেদ",
        detectedHeadingsTitle: "শনাক্তকৃত শিরোনাম",
        heading1Badge: "শিরোনাম ১",
        heading2Badge: "শিরোনাম ২",
        flaggedTitle: "চিহ্নিত অনিশ্চিত শব্দ",
        ocrGuessLabel: "ওসিআর অনুমান:",
        suggestedFixLabel: "প্রস্তাবিত সংশোধন:",
        confirmOnlyLabel: "বানান পরিবর্তনের প্রয়োজন নেই — সঠিক কি না নিশ্চিত করুন।",
        acceptBtn: "গ্রহণ করুন",
        confirmBtn: "নিশ্চিত করুন",
        editBtn: "সম্পাদনা",
        saveEditBtn: "সংরক্ষণ",
        cancelEditBtn: "বাতিল",
        reviewedBadge: "যাচাইকৃত",
        brailleStripTitle: "নির্বাচিত শব্দের ব্রেইল কোষ প্রিভিউ",
        brailleStripDefault: "ব্রেইল কোষ দেখতে উপরের যেকোনো চিহ্নিত শব্দে ট্যাপ, হোভার বা ফোকাস করুন।",
        illustrativeTag: "দৃষ্টান্তমূলক, যাচাইকৃত নয়",
        looksGoodBtn: "ঠিক আছে, রূপান্তর করুন",
        looksGoodHint: "এগিয়ে যেতে ৩টি চিহ্নিত শব্দই যাচাই করুন।",
        backToUploadBtn: "আপলোডে ফিরে যান"
      },

      convert: {
        heading: "রূপান্তরিত আউটপুট (প্রতিষ্ঠান ভিউ)",
        reviewSummaryTemplate: "{total}টি চিহ্নিত শব্দের মধ্যে {done}টি মানুষ কর্তৃক যাচাই করা হয়েছে।",
        brailleCard: {
          title: "ব্রেইল-প্রস্তুত ফাইল",
          audienceTag: "শুধুমাত্র প্রতিষ্ঠানের জন্য",
          fileBadge: ".brf",
          tag: "দৃষ্টান্তমূলক, যাচাইকৃত নয়",
          toggleDots: "ডট",
          toggleText: "লেখা",
          downloadBtn: "ব্রেইল ফাইল ডাউনলোড করুন"
        },
        audioCard: {
          title: "অডিও আউটপুট",
          prompt: "প্রকাশের আগে শুনুন",
          audienceTag: "প্রতিষ্ঠান ও শিক্ষার্থী",
          downloadBtn: "অডিও ডাউনলোড করুন"
        },
        accessibleCard: {
          title: "সহজপাঠ্য লেখা আউটপুট",
          audienceTag: "প্রতিষ্ঠান ও শিক্ষার্থী",
          downloadBtn: "সহজপাঠ্য লেখা ডাউনলোড করুন"
        },
        proceedPublishBtn: "প্রকাশের ধাপে যান",
        backToReviewBtn: "যাচাইয়ে ফিরে যান"
      },

      publish: {
        heading: "শিক্ষার্থী লাইব্রেরিতে প্রকাশ করুন",
        sub: "শিক্ষার্থীরা পড়া বা শোনার আগে একজন মানুষকে নিশ্চিত করতে হবে যে অডিও পরীক্ষা করা হয়েছে।",
        gateTitle: "অডিও অনুমোদন ধাপ",
        gateDesc: "একজন কর্মী অডিওর মান শুনে অনুমোদন দিচ্ছেন তা অনুকরণ করে। শিক্ষার্থীরা কেবল অডিও ও সহজপাঠ্য লেখা পাবে — ব্রেইল নয়।",
        markCheckedBtn: "অডিও পরীক্ষিত হিসেবে চিহ্নিত করুন",
        markedCheckedLabel: "কর্মী কর্তৃক অডিও পরীক্ষিত",
        publishBtn: "শিক্ষার্থী লাইব্রেরিতে প্রকাশ করুন",
        publishDisabledHint: "প্রকাশ সক্রিয় করতে উপরে 'অডিও পরীক্ষিত হিসেবে চিহ্নিত করুন' চাপুন।",
        successTitle: "শিক্ষার্থী লাইব্রেরিতে প্রকাশিত হয়েছে",
        successDesc: "Class9_Physics_Ch3.pdf (২৪ পৃষ্ঠা) এখন বিনামূল্যের শিক্ষার্থী লাইব্রেরিতে অডিও ও সহজপাঠ্য লেখাসহ যুক্ত হয়েছে। প্রভাব ড্যাশবোর্ডে ২৪ পৃষ্ঠা যোগ হয়েছে।",
        viewLibraryBtn: "শিক্ষার্থী লাইব্রেরি খুলুন",
        viewImpactBtn: "প্রভাব ড্যাশবোর্ড দেখুন",
        convertAnotherBtn: "আরেকটি নথি রূপান্তর করুন"
      }
    },

    audioPlayer: {
      label: "অনুকৃত অডিও",
      noAudioNote: "নিঃশব্দ অনুকৃত প্লেয়ার (কোনো অডিও ফাইল বা স্পিচ এপিআই নেই)",
      play: "চালান",
      pause: "বিরতি",
      prevSection: "পূর্ববর্তী অংশ",
      nextSection: "পরবর্তী অংশ",
      speedLabel: "গতি",
      sectionLabel: "বর্তমান অংশ:"
    },

    accessibleText: {
      outlineTitle: "শিরোনাম কাঠামো",
      readingOrderTitle: "পাঠক্রম",
      imageSectionTitle: "নমুনা চিত্র ও বিকল্প বর্ণনা",
      imageAltText: "একটি সহজ স্পর্শযোগ্য চিত্র: একটি বাংলা পৃষ্ঠা থেকে প্রতিষ্ঠানের জন্য ব্রেইল ডট এবং শিক্ষার্থীদের জন্য অডিও তরঙ্গ ও কাঠামোবদ্ধ লেখা তৈরি হচ্ছে।",
      imageSvgCaption: "SVG চিত্রে role=\"img\" ও aria-label হিসেবে বিকল্প বর্ণনা যুক্ত",
      previewTitle: "স্ক্রিন রিডার প্রিভিউ (অনুকরণ)",
      previewHint: "স্ক্রিন রিডার কীভাবে ধারাবাহিকভাবে ঘোষণা করে তা দেখাতে সারিগুলো একে একে হাইলাইট হয়। এই প্রোটোটাইপে কোনো শব্দ নেই।",
      playPreviewBtn: "প্রিভিউ চালান",
      stopPreviewBtn: "প্রিভিউ থামান",
      prefixes: {
        h1: "শিরোনাম, স্তর ১:",
        h2: "শিরোনাম, স্তর ২:",
        p: "অনুচ্ছেদ:",
        img: "ছবি:"
      }
    },

    library: {
      title: "শিক্ষার্থী লাইব্রেরি",
      subtitle: "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থী ও কর্মীদের জন্য বিনামূল্যে অডিও ও সহজপাঠ্য লেখা। এখানে কখনোই ব্রেইল ফাইল দেখানো হয় না।",
      freeBadge: "দৃষ্টিপ্রতিবন্ধী ব্যবহারকারীদের জন্য বিনামূল্যে · শুধুমাত্র অডিও ও সহজপাঠ্য লেখা",
      studentPreviewBadge: "শিক্ষার্থী ভিউ প্রিভিউ (প্রতিষ্ঠান হিসেবে সাইন ইনকৃত)",
      publishedBadge: "প্রতিষ্ঠান কর্তৃক সদ্য প্রকাশিত",
      fictionalBadge: "কাল্পনিক নমুনা",
      openDocBtn: "নথি খুলুন",
      backToListBtn: "শিক্ষার্থী লাইব্রেরিতে ফিরুন",
      outputsLabel: "উপলব্ধ ফরম্যাট:",
      formatAudio: "অডিও",
      formatText: "সহজপাঠ্য লেখা",
      documents: [
        {
          id: "doc-1",
          isFictionalSample: false,
          title: "ব্রেইল ও শিক্ষা — পরিচিতি অধ্যায়",
          titleAlt: "Braille and Education — Introductory Chapter",
          sourceTag: "মূল নমুনা নথি",
          pages: 12,
          duration: "0:42",
          summary: "শিক্ষায় ব্রেইলের গুরুত্ব এবং প্রযুক্তি কীভাবে বাংলা বই তৈরি দ্রুত করতে পারে তা নিয়ে নমুনা অধ্যায়।",
          headings: [
            { id: "h1", level: 1, text: "ব্রেইল ও শিক্ষা" },
            { id: "h2", level: 2, text: "চ্যালেঞ্জ" }
          ],
          blocks: [
            { type: "h1", text: "ব্রেইল ও শিক্ষা" },
            { type: "p", text: "ব্রেইল পদ্ধতি দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীদের পড়াশোনার একটি গুরুত্বপূর্ণ মাধ্যম।" },
            { type: "h2", text: "চ্যালেঞ্জ" },
            { type: "p", text: "কিন্তু বাংলা ভাষায় ব্রেইল বই তৈরি করা সময়সাপেক্ষ এবং ব্যয়বহুল। সহজ প্রযুক্তি এই কাজকে দ্রুত ও সবার জন্য সহজলভ্য করতে পারে।" },
            { type: "img", text: "একটি সহজ স্পর্শযোগ্য চিত্র: একটি বাংলা পৃষ্ঠা থেকে প্রতিষ্ঠানের জন্য ব্রেইল ডট এবং শিক্ষার্থীদের জন্য অডিও তরঙ্গ ও কাঠামোবদ্ধ লেখা তৈরি হচ্ছে।" }
          ]
        },
        {
          id: "doc-2",
          isFictionalSample: true,
          title: "বিশ্ববিদ্যালয় পরীক্ষার নির্দেশিকা (কাল্পনিক নমুনা)",
          titleAlt: "University Exam Guidelines (Fictional Sample)",
          sourceTag: "কাল্পনিক নমুনা",
          pages: 6,
          duration: "0:30",
          summary: "পরীক্ষার নির্দেশিকা কীভাবে অডিও ও সহজপাঠ্য লেখায় প্রকাশিত হয় তার সংক্ষিপ্ত কাল্পনিক নমুনা।",
          headings: [
            { id: "d2h1", level: 1, text: "পরীক্ষার সাধারণ নিয়মাবলী" },
            { id: "d2h2", level: 2, text: "অতিরিক্ত সময় ও শ্রুতিলেখক" }
          ],
          blocks: [
            { type: "h1", text: "পরীক্ষার সাধারণ নিয়মাবলী" },
            { type: "p", text: "সকল পরীক্ষার্থীকে পরীক্ষা শুরুর ত্রিশ মিনিট আগে কেন্দ্রে উপস্থিত থাকতে হবে। এটি একটি কাল্পনিক নমুনা।" },
            { type: "h2", text: "অতিরিক্ত সময় ও শ্রুতিলেখক" },
            { type: "p", text: "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীরা বিশ্ববিদ্যালয়ের নিয়ম অনুযায়ী অতিরিক্ত সময় এবং প্রবেশগম্য ডিজিটাল কপি পাবেন।" },
            { type: "img", text: "একটি সহজ স্পর্শযোগ্য চিত্র: একটি বাংলা পৃষ্ঠা থেকে প্রতিষ্ঠানের জন্য ব্রেইল ডট এবং শিক্ষার্থীদের জন্য অডিও তরঙ্গ ও কাঠামোবদ্ধ লেখা তৈরি হচ্ছে।" }
          ]
        },
        {
          id: "doc-3",
          isFictionalSample: true,
          title: "কর্মক্ষেত্র পরিচিতি সহায়িকা (কাল্পনিক নমুনা)",
          titleAlt: "Workplace Onboarding Handbook (Fictional Sample)",
          sourceTag: "কাল্পনিক নমুনা",
          pages: 10,
          duration: "0:36",
          summary: "দৃষ্টিপ্রতিবন্ধী কর্মীদের জন্য কর্মক্ষেত্রের নথি রূপান্তরের সংক্ষিপ্ত কাল্পনিক নমুনা।",
          headings: [
            { id: "d3h1", level: 1, text: "অফিস নিরাপত্তা ও যোগাযোগ" },
            { id: "d3h2", level: 2, text: "সহায়ক প্রযুক্তি সহায়তা" }
          ],
          blocks: [
            { type: "h1", text: "অফিস নিরাপত্তা ও যোগাযোগ" },
            { type: "p", text: "প্রতিটি কর্মীর জন্য জরুরি নির্গমন পথ এবং অভ্যন্তরীণ নীতিমালা সহজপাঠ্য ফরম্যাটে দেওয়া হয়েছে। এটি একটি কাল্পনিক নমুনা।" },
            { type: "h2", text: "সহায়ক প্রযুক্তি সহায়তা" },
            { type: "p", text: "স্ক্রিন রিডার উপযোগী নথি ও অডিও সংস্করণ কর্মক্ষেত্রের সকল প্রশিক্ষণ উপকরণে যুক্ত থাকবে।" },
            { type: "img", text: "একটি সহজ স্পর্শযোগ্য চিত্র: একটি বাংলা পৃষ্ঠা থেকে প্রতিষ্ঠানের জন্য ব্রেইল ডট এবং শিক্ষার্থীদের জন্য অডিও তরঙ্গ ও কাঠামোবদ্ধ লেখা তৈরি হচ্ছে।" }
          ]
        }
      ],
      publishedDocTemplate: {
        id: "doc-published",
        isFictionalSample: false,
        title: "নবম শ্রেণির পদার্থবিজ্ঞান — অধ্যায় ৩ (ওয়ার্কস্পেস থেকে প্রকাশিত)",
        titleAlt: "Class 9 Physics — Chapter 3 (Class9_Physics_Ch3.pdf)",
        sourceTag: "এই সেশনে প্রকাশিত",
        pages: 24,
        duration: "0:42",
        summary: "মানুষের লেখা যাচাই ও অনুকৃত অডিও পরীক্ষার পর প্রতিষ্ঠান ওয়ার্কস্পেস থেকে প্রকাশিত।"
      }
    },

    pricing: {
      title: "মূল্যনীতি",
      subtitle: "প্রতিষ্ঠানের রূপান্তর ফি দিয়ে শিক্ষার্থীদের বিনামূল্যের পাঠাগার সচল রাখার পরিকল্পনা।",
      assumptionTag: "অনুমান, নির্মাণ পর্যায়ে পরিমাপ করা হবে",
      tiers: [
        {
          audience: "পাইলট অংশীদার",
          status: "প্রথম ১০০ পৃষ্ঠা বিনামূল্যে",
          desc: "প্রাথমিক ব্রেইল ইউনিট, এনজিও ও বিশ্ববিদ্যালয়গুলোর জন্য মুদ্রিত বাংলা কর্মপ্রবাহ যাচাইয়ের সুযোগ।",
          includes: [
            "পাইলট অংশীদারদের জন্য প্রথম ১০০ পৃষ্ঠা বিনামূল্যে",
            "ব্রেইল-প্রস্তুত ফাইল (.brf), অডিও এবং সহজপাঠ্য লেখা",
            "মানব-যাচাই ওয়ার্কস্পেস"
          ],
          cta: "পাইলট নির্বাচন করুন (ডেমো)",
          actionType: "demo-toast"
        },
        {
          audience: "পৃষ্ঠা-প্রতি মূল্য",
          status: "প্রতি পৃষ্ঠা ১৫ টাকা",
          desc: "প্রতিষ্ঠানগুলো প্রতি পৃষ্ঠায় ১৫ টাকা প্রদান করবে, যাতে ব্রেইল-প্রস্তুত ফাইল, অডিও এবং সহজপাঠ্য লেখা অন্তর্ভুক্ত।",
          includes: [
            "প্রতিষ্ঠানগুলো প্রতি পৃষ্ঠায় ১৫ টাকা প্রদান করবে, যাতে ব্রেইল-প্রস্তুত ফাইল, অডিও এবং সহজপাঠ্য লেখা অন্তর্ভুক্ত।",
            "মাসিক কোনো ন্যূনতম বাধ্যবাধকতা নেই",
            "শিক্ষার্থী লাইব্রেরিতে অডিও ও লেখা প্রকাশ"
          ],
          cta: "পৃষ্ঠা-প্রতি নির্বাচন (ডেমো)",
          actionType: "demo-toast"
        },
        {
          audience: "মাসিক প্রতিষ্ঠান পরিকল্পনা",
          status: "মাসে প্রায় ৫,০০০ টাকা",
          desc: "সক্রিয় উৎপাদন দলের জন্য মাসে সর্বোচ্চ ৪০০ পৃষ্ঠা (প্রতি পৃষ্ঠা ১২.৫০ টাকা)।",
          includes: [
            "মাসে সর্বোচ্চ ৪০০ পৃষ্ঠা (প্রতি পৃষ্ঠা ১২.৫০ টাকা)",
            "দাতা সংস্থার মাধ্যমে স্পন্সরড প্রবেশাধিকার",
            "বিস্তারের পথ: ব্রেইল ইউনিট ও এনজিও, এরপর বিশ্ববিদ্যালয় ও স্কুল, তারপর প্রকাশক"
          ],
          cta: "মাসিক পরিকল্পনা নির্বাচন (ডেমো)",
          actionType: "demo-toast"
        },
        {
          audience: "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থী",
          status: "বিনামূল্যে",
          desc: "শিক্ষার্থী লাইব্রেরির মাধ্যমে শিক্ষার্থীরা বিনামূল্যে পড়েন ও শোনেন।",
          includes: [
            "শিক্ষার্থী লাইব্রেরিতে সীমাহীন বিনামূল্যের প্রবেশাধিকার",
            "মানব-পরীক্ষিত অডিও ও স্ক্রিন-রিডার উপযোগী বাংলা লেখা",
            "শিক্ষার্থী লাইব্রেরিতে কোনো ব্রেইল ফাইল বা ফি নেই"
          ],
          cta: "শিক্ষার্থী লাইব্রেরি খুলুন",
          actionType: "library"
        }
      ],
      assumptionLine: "প্রতিষ্ঠানগুলো প্রতি পৃষ্ঠায় প্রায় ১৫ টাকা দেবে; যাচাইয়ে প্রতি পৃষ্ঠায় প্রায় ৮ মিনিট সময় লাগবে।",
      pathToScale:
        "বিস্তারের পথ: ব্রেইল ইউনিট ও এনজিও, এরপর বিশ্ববিদ্যালয় ও স্কুল, তারপর প্রকাশক — পৃষ্ঠা-প্রতি ফি, সাবস্ক্রিপশন ও স্পন্সরড সহায়তায় পরিচালিত।",
      sourcesLine: "সূত্র: বিক্রয় বিজ্ঞাপন (বাংলা টাইপিং, প্রতি পৃষ্ঠা ১৫ থেকে ৩৫ টাকা), পেস্কেল ২০২৬, গুগল ক্লাউড মূল্যতালিকা।"
    },

    howItWorks: {
      title: "লিপিবন্ধু এআই যেভাবে কাজ করার পরিকল্পনা করেছে",
      subtitle: "নির্মাণ পর্যায়ের ছয়টি পরিকল্পিত পাইপলাইন ধাপ। এই স্ট্যাটিক প্রোটোটাইপে এগুলোর কোনোটি সরাসরি চলে না।",
      plannedBadge: "নির্মাণ পর্যায়ে পরিকল্পিত",
      stages: [
        { id: "in", label: "Input", desc: "মুদ্রিত বাংলা পিডিএফ বা স্ক্যান" },
        { id: "ocr", label: "OCR", desc: "বাংলা অক্ষর ও লেআউট শনাক্তকরণ" },
        { id: "ai", label: "AI Cleanup", desc: "ইউনিকোড ঠিক করা ও সন্দেহজনক শব্দ চিহ্নিতকরণ" },
        { id: "hr", label: "Human review", desc: "ব্যক্তি চিহ্নিত শব্দ ও শিরোনাম যাচাই করেন" },
        { id: "br", label: "Rule-based Braille", desc: "বাংলা ব্রেইল নিয়মে .brf রূপান্তর" },
        { id: "out", label: "Audio & Accessible text", desc: "শিক্ষার্থীদের জন্য পরীক্ষিত অডিও ও লেখা" }
      ],
      limitsTitle: "বর্তমান সীমাবদ্ধতা ও বাস্তব পরিধি",
      limits: [
        "পরিষ্কার মুদ্রিত বাংলা লেখায় সবচেয়ে ভালো কাজ করে।",
        "হাতের লেখা, জটিল বহু-কলাম টেবিল এবং উচ্চতর গাণিতিক চিহ্ন প্রাথমিক পর্যায়ে আওতার বাইরে।",
        "বাংলা যুক্তাক্ষর ওসিআরের জন্য সবচেয়ে কঠিন অংশ, তাই পাইলট পর্যায়ে নির্ভুলতার হার পরিমাপ ও প্রকাশ করা হবে।"
      ],
      gapTitle: "বর্তমানে কী আছে এবং শূন্যস্থান কোথায়",
      gapColWho: "কারা",
      gapColWhat: "তারা কী করে",
      gapColGap: "শূন্যস্থান",
      gapRows: [
        {
          who: "NCTB ও a2i",
          what: "পাঠ্যবইয়ের জন্য ব্রেইল ও টকিং বুক",
          gap: "শুধুমাত্র পাঠ্যবই; বিলম্বের প্রতিবেদন; বেসরকারি স্কুল সরকারি পাঠ্যবইয়ের আওতায় নয়"
        },
        {
          who: "CDD Braille Production Unit",
          what: "বাংলা ও ইংরেজিতে ব্রেইল উৎপাদন",
          gap: "হাতে প্রস্তুতির কারণে সক্ষমতা সীমিত"
        },
        {
          who: "BERDO, Assistants for Blind Children, Sporsho Braille Corner",
          what: "ব্রেইল বই ও ছাপাখানা",
          gap: "ছোট সংগ্রহশালা"
        },
        {
          who: "গবেষণা সরঞ্জাম (বিশ্ববিদ্যালয় থিসিস, ব্রেইল-টু-টেক্সট)",
          what: "ব্রেইল থেকে লেখা বা ভয়েস প্রোটোটাইপ",
          gap: "মূলত একাডেমিক, প্রতিষ্ঠানের জন্য সেবা নয়"
        },
        {
          who: "বাংলা ওসিআর ও স্পিচ টুল (Borno OCR, BanglaOCR, Katha)",
          what: "সাধারণ ওসিআর ও স্পিচ",
          gap: "ব্রেইল উৎপাদন কর্মপ্রবাহ নয়"
        }
      ],
      gapSummary: "রেফারেন্স বই, প্রশ্নপত্র, বিশ্ববিদ্যালয়ের উপকরণ ও নিয়োগকর্তার নথির জন্য কোনো স্বয়ংক্রিয়, মানব-যাচাইকৃত সেবা নেই।"
    },

    impact: {
      title: "প্রভাব: শিক্ষাসামগ্রীতে দ্রুত প্রবেশাধিকার, পরিমাপযোগ্য",
      subtitle: "পাইলট লক্ষ্যমাত্রা (অনুমান), প্রকৃত ফলাফল নয়।",
      demoTag: "ডেমো ডেটা",
      pilotGoalTag: "পাইলট লক্ষ্য",
      liveCounterLabel: "রূপান্তরিত পৃষ্ঠা (ডেমো)",
      liveCounterNote: "০ থেকে শুরু হয় এবং প্রতিষ্ঠান ওয়ার্কস্পেসে প্রকাশ করলে ২৪ বাড়ে।",
      tableColIndicator: "সূচক",
      tableColToday: "আজকের অবস্থা",
      tableColGoal: "পাইলট লক্ষ্য",
      goalRows: [
        {
          indicator: "এক পৃষ্ঠা প্রস্তুতের সময়",
          today: "হাতে টাইপিং ও প্রুফরিডিং: পরিমাপ করা হবে",
          goal: "প্রতি পৃষ্ঠায় প্রায় ৮ মিনিট (অনুমান)"
        },
        {
          indicator: "মাসে রূপান্তরিত পৃষ্ঠা",
          today: "০",
          goal: "৬০০"
        },
        {
          indicator: "সেবা পাওয়া প্রতিষ্ঠান",
          today: "০",
          goal: "৩"
        },
        {
          indicator: "পৌঁছানো শিক্ষার্থী",
          today: "০",
          goal: "অংশীদারদের সাথে নির্ধারণ করা হবে"
        },
        {
          indicator: "বিনামূল্যের পৃষ্ঠার পর অর্থ প্রদানে আগ্রহী অংশীদার",
          today: "প্রযোজ্য নয়",
          goal: "৩টির মধ্যে ২টি"
        },
        {
          indicator: "অংশীদারের নথিতে ওসিআর নির্ভুলতা",
          today: "প্রযোজ্য নয়",
          goal: "পরিমাপ ও প্রকাশ"
        }
      ],
      chartTitle: "আজকের অবস্থা বনাম পাইলট লক্ষ্য",
      chartPagesLabel: "মাসিক রূপান্তরিত পৃষ্ঠা",
      chartInstLabel: "সেবা পাওয়া প্রতিষ্ঠান",
      chartTodayLegend: "আজ",
      chartGoalLegend: "পাইলট লক্ষ্য",
      sdgBadge: "এসডিজি ৪ · লক্ষ্যমাত্রা ৪.৫",
      sdgLine: "এসডিজি ৪, লক্ষ্যমাত্রা ৪.৫: প্রতিবন্ধী ব্যক্তিদের জন্য শিক্ষায় সমান প্রবেশাধিকার।"
    },

    institutions: {
      title: "প্রতিষ্ঠানের জন্য",
      subtitle: "পাঠ্যবইয়ের বাইরের মুদ্রিত বাংলা নথিতে আমাদের পাইলট কার্যক্রমে অংশ নিন।",
      segmentsTitle: "গ্রাহক পর্যায়",
      segments: [
        {
          stage: "প্রথম গ্রাহক",
          name: "ব্রেইল উৎপাদন কেন্দ্র ও এনজিও",
          desc: "যে প্রতিষ্ঠানগুলো আজ হাতে নথি রূপান্তর করে।"
        },
        {
          stage: "পরবর্তী",
          name: "বিশ্ববিদ্যালয়",
          desc: "দৃষ্টিপ্রতিবন্ধী শিক্ষার্থী থাকা বিশ্ববিদ্যালয়সমূহ।"
        },
        {
          stage: "পরবর্তীতে",
          name: "স্কুল, প্রকাশক ও নিয়োগকর্তা",
          desc: "সহায়ক পাঠসামগ্রী, সহজপাঠ্য সংস্করণ ও কর্মক্ষেত্রের নির্দেশিকা।"
        }
      ],
      formTitle: "পাইলটের অনুরোধ করুন",
      formSubtitle: "অনুকৃত ফর্ম — জমা দিলে নিশ্চিতকরণ বার্তা দেখাবে, নেটওয়ার্কে কিছুই পাঠানো হবে না।",
      fields: {
        name: "আপনার নাম",
        org: "প্রতিষ্ঠানের নাম",
        email: "ইমেইল ঠিকানা",
        message: "আপনারা কোন ধরনের বাংলা নথি রূপান্তর করতে চান?"
      },
      errors: {
        nameRequired: "অনুগ্রহ করে আপনার নাম লিখুন।",
        orgRequired: "অনুগ্রহ করে প্রতিষ্ঠানের নাম লিখুন।",
        emailRequired: "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।",
        messageRequired: "অনুগ্রহ করে নথির সংক্ষিপ্ত বিবরণ দিন।"
      },
      submitBtn: "পাইলট অনুরোধ পাঠান (ডেমো)",
      submittedNotice: "ডেমো নিশ্চিতকরণ: আপনার পাইলট অনুরোধ স্থানীয়ভাবে যাচাই হয়েছে। কোনো তথ্য পাঠানো হয়নি।"
    },

    about: {
      title: "লিপিবন্ধু এআই সম্পর্কে",
      subtitle: "হাতের বাংলা ব্রেইল প্রস্তুতির দীর্ঘসূত্রতা ও দৈনন্দিন প্রবেশগম্য পাঠের ব্যবধান কমানো।",
      problemTitle: "সমস্যা ও মূল কারণ",
      problemBody:
        "বাংলাদেশে দৃষ্টিপ্রতিবন্ধী শিক্ষার্থীদের ব্রেইল পাঠ্যবই পেতে এখনো মাসের পর মাস অপেক্ষা করতে হয়, এবং রেফারেন্স বই, প্রশ্নপত্র, বিশ্ববিদ্যালয়ের উপকরণ ও কর্মক্ষেত্রের নথি প্রায়ই প্রবেশগম্য থাকে না। ব্রেইলের জন্য বাংলা লেখা প্রস্তুত করা হাতের কাজ এবং পাঠ্যবইয়ের বাইরে কোনো স্বয়ংক্রিয়, মানব-যাচাইকৃত সেবা নেই।",
      sdgTitle: "এসডিজি ৪, লক্ষ্যমাত্রা ৪.৫",
      sdgBody: "এসডিজি ৪, লক্ষ্যমাত্রা ৪.৫: প্রতিবন্ধী ব্যক্তিদের জন্য শিক্ষায় সমান প্রবেশাধিকার।",
      roadmapTitle: "রোডম্যাপ",
      roadmap: [
        {
          phase: "১১ থেকে ২০ ডিসেম্বর",
          desc: "১১ থেকে ২০ ডিসেম্বর: একটি কার্যকর পথ তৈরি: আপলোড, যাচাই, প্রতিষ্ঠানের জন্য ব্রেইল-প্রস্তুত ফাইল, শিক্ষার্থীদের জন্য অডিও ও সহজপাঠ্য লেখা।"
        },
        {
          phase: "২১ ডিসেম্বর",
          desc: "ডেমো ডে।"
        },
        {
          phase: "জানুয়ারি থেকে মার্চ ২০২৭",
          desc: "৩ জন অংশীদারের সাথে ৩ মাসের পাইলট। এরপর এনজিও ও বিশ্ববিদ্যালয়, তারপর স্কুল, প্রকাশক ও দাতা সংস্থা।"
        }
      ],
      teamTitle: "দল",
      teamName: "three braincells",
      teamInstitution: "ব্র্যাক বিশ্ববিদ্যালয় (BRAC University)",
      teamTrack: "Edtech track · এসডিজি ৪.৫",
      teamMembersLabel: "দলের সদস্য",
      teamMembers: ["Ananna Deb", "Noshin Nawar", "Subaita Binte Belal"]
    },

    contact: {
      title: "যোগাযোগ করুন",
      subtitle: "প্রাতিষ্ঠানিক পাইলট, প্রবেশগম্যতা মতামত বা প্রোটোটাইপ সম্পর্কে যোগাযোগ করুন।",
      formTitle: "বার্তা পাঠান (ডেমো)",
      formNote: "অনুকৃত যোগাযোগ ফর্ম — কোনো তথ্য পাঠানো বা সংরক্ষণ করা হয় না।",
      fields: {
        name: "আপনার নাম",
        email: "ইমেইল ঠিকানা",
        roleType: "আমি একজন",
        message: "বার্তা"
      },
      roleOptions: [
        { value: "institution", label: "প্রতিষ্ঠান" },
        { value: "student", label: "শিক্ষার্থী" },
        { value: "other", label: "অন্যান্য" }
      ],
      errorSummaryHeading: "অনুগ্রহ করে চিহ্নিত ক্ষেত্রগুলো ঠিক করুন:",
      errors: {
        nameRequired: "অনুগ্রহ করে আপনার নাম লিখুন।",
        emailInvalid: "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।",
        messageRequired: "অনুগ্রহ করে একটি বার্তা লিখুন।"
      },
      submitBtn: "বার্তা পাঠান (ডেমো)",
      submittedNotice: "ডেমো নিশ্চিতকরণ: বার্তা স্থানীয়ভাবে যাচাই হয়েছে। কিছুই পাঠানো হয়নি।",
      directEmailLabel: "সরাসরি ইমেইল:"
    },

    voice: {
      title: "ভয়েস কন্ট্রোল (অনুকরণ)",
      note: "ভয়েস রিকগনিশন নির্মাণ পর্যায়ে পরিকল্পিত। এই প্যানেলটি কেবল তা অনুকরণ করে।",
      watchDemoBtn: "ডেমো দেখুন",
      closeBtn: "প্যানেল বন্ধ করুন",
      transcriptLabel: "অনুকৃত ভয়েস প্রতিলিপি",
      transcriptIdle: "'ডেমো দেখুন' চাপুন অথবা নিচের যেকোনো কমান্ড বোতাম নির্বাচন করুন।",
      demoSteps: [
        "শোনা হচ্ছে (অনুকরণ)...",
        "শনাক্তকৃত কমান্ড: \"লাইব্রেরিতে যান\"",
        "শিক্ষার্থী লাইব্রেরি খোলা হচ্ছে..."
      ],
      commandsHeading: "পরিকল্পিত কমান্ডসমূহ (অনুকরণ করতে ক্লিক করুন)",
      readPagePrefix: "পাতার সারাংশ (শুধুমাত্র প্যানেলে প্রদর্শিত, কোনো টেক্সট-টু-স্পিচ নয়):",
      helpText:
        "সাহায্য: নিয়ন্ত্রণগুলোর মধ্যে যেতে Tab, বোতাম চাপতে Enter/Space, ডেস্কটপে ভয়েস প্যানেল খুলতে Alt+Shift+V এবং হোম পেজে ব্রেইল লেন্স সরাতে Arrow কী ব্যবহার করুন।",
      commands: [
        { id: "go-library", label: "লাইব্রেরিতে যান" },
        { id: "open-doc-1", label: "প্রথম নথি খুলুন" },
        { id: "open-doc-2", label: "দ্বিতীয় নথি খুলুন" },
        { id: "open-doc-3", label: "তৃতীয় নথি খুলুন" },
        { id: "play", label: "চালান" },
        { id: "pause", label: "বিরতি" },
        { id: "faster", label: "দ্রুত" },
        { id: "slower", label: "ধীর" },
        { id: "next-sec", label: "পরবর্তী অংশ" },
        { id: "prev-sec", label: "পূর্ববর্তী অংশ" },
        { id: "go-home", label: "হোমে যান" },
        { id: "switch-bn", label: "বাংলায় যান" },
        { id: "switch-en", label: "ইংরেজিতে যান" },
        { id: "read-page", label: "এই পাতা পড়ুন" },
        { id: "help", label: "সাহায্য" }
      ]
    }
  }
};
