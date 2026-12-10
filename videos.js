/*
  Tungsten Power PDF Help Page - content file
  ------------------------------------------------
  This is the only file you need to edit to add or change videos.

  A section can set `under: "<other section title>"` to sit below that
  section in the same column instead of taking its own grid slot.

  Each tile has:
    label   : text on the tile (use \n for a line break)
    level   : "basic" | "advanced" | "implementation"
    videos  : list of videos, built with the helpers below (optional)
    docs    : a key from DOCS below, or a full URL (used when there is no video,
              and shown as a "Documentation" link in the player).
              "search" opens the help search results for the tile's label.
    search  : optional search text to use instead of the label (with docs: "search")

  Video helpers:
    yt("VIDEO_ID", "Title")            YouTube video (plays in the popup)
    yt("VIDEO_ID", "Title", 622)       YouTube video starting at 622 seconds
    dc("item-slug", "Title")           Tungsten Demo Center item
                                       (https://www.tungstendemocenter.com/items/<slug>)
                                       Demo Center pages always open in a new tab.
    link("https://...", "Title")       Any other video page, opens in a new tab.
*/

function yt(id, title, start) { return { type: "yt", id: id, title: title, start: start || 0 }; }
function dc(slug, title) { return { type: "dc", url: "https://www.tungstendemocenter.com/items/" + slug, title: title }; }
function link(url, title) { return { type: "link", url: url, title: title }; }

var DS = "https://docshield.tungstenautomation.com/PowerPDF/en_US/2025.3-jlrwz2ja2j";
var DOCS = {
  portal:   "https://docshield.tungstenautomation.com/Portal/Products/PowerPDF/2025.3-jlrwz2ja2j/PowerPDF.htm",
  help:     DS + "/help/PowerPDF_help/index.html",
  // docs: "search" opens the help with its search box filled in with the tile's
  // label (or the tile's optional `search` text), e.g. c_welcome.html?s=Accessibility%20Checker
  search:   DS + "/help/PowerPDF_help/PowerPDF_help/c_welcome.html?s=",
  cloud:    DS + "/help/PowerPDF_cloudhelp/index.html",
  gsg:      DS + "/print/TungstenPowerPDFGettingStartedGuide_EN.pdf",
  specs:    DS + "/print/TungstenPowerPDFForWindowsTechnicalSpecifications_2025.3_EN.pdf",
  network:  DS + "/print/TungstenPowerPDFNetworkInstallationGuide_EN.pdf",
  automation: DS + "/print/TungstenPowerPDFAutomationCommandLineDevelopersGuide_EN.pdf",
  sdk:      DS + "/sdkhelp/TungstenPowerPDFConnectorSDKHelp.html",
  js:       DS + "/print/TungstenPowerPDFJavaScriptReferenceGuide_EN.pdf",
  sharepoint: DS + "/print/TungstenPDFSharePointExtensionsInstallationGuide_EN.pdf",
  infosec:  DS + "/print/TungstenPowerPDFCloudInfoSecPrimer_EN.pdf",
  cls:      "https://docshield.tungstenautomation.com/PowerPDF/en_US/CloudLicenseService/help/PowerPDF_cloudlicensing/index.html",
  editions: "https://www.tungstenautomation.com/products/power-pdf",
  advanced: "https://www.tungstenautomation.com/products/power-pdf/advanced",
  release:  "https://www.tungstenautomation.com/products/power-pdf/release-highlights"
};

var PPDF = {
  title: "Tungsten Power PDF",
  subtitle: "Help & Training Videos",
  tagline: "Short videos for every Power PDF feature, from creating your first PDF to rolling it out across the enterprise",
  playlist: "https://www.youtube.com/playlist?list=PLJCKE52r59t3lpndUaVSjDcZDW0jwQ-mw",
  docsPortal: DOCS.portal,
  levels: {
    basic: "Basic",
    advanced: "Advanced",
    implementation: "Implementation"
  },

  sections: [
    /* ---------------- GETTING STARTED ---------------- */
    {
      title: "Start Here", color: "linear-gradient(90deg, #00EB86, #00A0FB)",
      groups: [
        { title: "Overview", tiles: [
          { label: "Power PDF\nOverview", level: "basic", docs: "gsg", videos: [
            yt("yV4qVfHPs-s", "Power PDF overview (incl. Copilot)"),
            yt("ujqdEJ1XjqQ", "Power PDF overview (incl. 3D support)"),
            dc("how-to-use-tungsten-power-pdf", "How to Use Tungsten Power PDF (Demo Center)")
          ]},
          { label: "Change the\nUI Settings", level: "basic", docs: "search", videos: [
            yt("nGY3c6B48kE", "How to Change the UI Settings in Power PDF"),
            yt("1uP64P0d82g", "Change the UI settings in Power PDF")
          ]},
          { label: "Full Tutorial\nPlaylist", level: "basic", docs: "search", videos: [
            link("https://www.youtube.com/playlist?list=PLJCKE52r59t3lpndUaVSjDcZDW0jwQ-mw", "How to Use Power PDF (YouTube playlist)")
          ]},
          { label: "What's New\nin Power PDF", level: "advanced", docs: "release" },
          { label: "Deployment\nGuide (PDF)", level: "implementation", docs: "network" },
          { label: "Technical\nSpecifications", level: "implementation", docs: "specs" }
        ]}
      ]
    },

    /* ---------------- PDF CREATION & CONVERSION ---------------- */
    {
      title: "PDF Creation & Conversion", color: "#00EB86",
      groups: [
        { title: "Create", tiles: [
          { label: "From Any App\n(Virtual Printer)", level: "basic", docs: "search", videos: [
            yt("QI4YQ9MG_e8", "Create a PDF in Power PDF"),
            yt("LkohpO6f7Oc", "How to Create a PDF or Combine Multiple PDF Files")
          ]},
          { label: "From MS Office\n(Word/Excel/PPT)", level: "basic", docs: "search", videos: [
            yt("k1u3VCkm8mg", "Create a PDF from MS Office Apps"),
            yt("NIC4tcAhKNI", "How to Create a PDF from Microsoft Office")
          ]},
          { label: "From Scanner\n& Camera", level: "basic", docs: DS + "/help/PowerPDF_help/PowerPDF_help/t_createpdffilesfromascanner.html" },
          { label: "From Web\nPages", level: "basic", docs: "search", videos: [
            yt("wVUXZ7RzQMo", "Create a PDF from a Web URL"),
            yt("ozlrv6lzYV4", "How to Create a PDF from a Web Page or a Complete Website")
          ]},
          { label: "Blank PDF\nCreation", level: "basic", docs: DS + "/help/PowerPDF_help/PowerPDF_help/t_createpdffilesfromthefilemenu.html#task_v1h_44t_wjb_blank_pdf" },
          { label: "PDF/A\nArchival", level: "advanced", docs: "search" }
        ]},
        { title: "Convert", tiles: [
          { label: "PDF to Word", level: "basic", docs: "search", videos: [
            yt("GKxa8PiueIc", "Convert a PDF to Microsoft Word"),
            yt("BiA-bAC5Px4", "How to Convert a PDF to Microsoft Word"),
            yt("Rdq-u1yvAH0", "Convert Specific Pages from PDF to Microsoft Word")
          ]},
          { label: "PDF to Excel", level: "basic", docs: "search", videos: [
            yt("b1DZZAGH-jE", "Convert a PDF to Microsoft Excel")
          ]},
          { label: "PDF to PPT", level: "basic", docs: "search" },
          { label: "PDF to Image", level: "basic", docs: "search" },
          { label: "Batch\nConversion", level: "advanced", docs: "search", videos: [
            yt("W1nhKX5NBoE", "Setup a Batch Sequence in Power PDF"),
            yt("Um5_Lsu17_o", "How to Set Up a Batch Sequence for Your PDF Workflow"),
            yt("3V1gkNlPGSE", "How to Manipulate a PDF with a Batch Sequence")
          ]},
          { label: "OCR to\nSearchable", level: "basic", docs: "search" }
        ]},
        { title: "Forms", tiles: [
          { label: "Interactive\nForm Fields", level: "basic", docs: "search", videos: [
            yt("bVGfdZwXn9c", "How to Create Fillable PDF Forms"),
            yt("NWkaaZUc0-A", "How to Add Fields to Existing PDF Forms"),
            yt("-s0ZHQglDp8", "How to Modify Form Fields and Elements")
          ]},
          { label: "Auto Form\nDetection", level: "basic", docs: "search", videos: [
            yt("oCEGYy8OYPY", "Easily Create Fillable PDF Forms")
          ]},
          { label: "Form Data\nExport", level: "advanced", docs: "search", videos: [
            yt("UO7RrbXVfpk", "Form Data Extraction using Power PDF")
          ]}
        ]}
      ]
    },

    /* ---------------- EDITING & REVIEW ---------------- */
    {
      title: "Editing & Review", color: "#00A0FB",
      groups: [
        { title: "Edit", tiles: [
          { label: "Text Editing\n& Formatting", level: "basic", docs: "search", videos: [
            yt("y21yZqEnT8k", "Edit Text with Power PDF"),
            yt("Z1jjg8THLAw", "How to Easily Edit Text in a PDF"),
            yt("Iup8044vu4g", "How to Add Text to a PDF Document")
          ]},
          { label: "Advanced\nEditing", level: "advanced", docs: "search", videos: [
            yt("Ok-FbfbRaNk", "Advanced Editing with Power PDF"),
            yt("bngfgwFQQj8", "How to Do Advanced PDF Editing")
          ]},
          { label: "Image Insert\n& Manipulation", level: "basic", docs: "search", videos: [
            yt("eY_cig-SKqw", "Edit Images with Power PDF"),
            yt("ZwxUvz_av0w", "How to Edit Images and Photos in a PDF")
          ]},
          { label: "Page Mgmt\n(Add/Delete/Rotate)", level: "basic", docs: "search", search: "add delete rotate pages", videos: [
            yt("ezTmhR-M22w", "How to Rearrange Pages in a PDF Document")
          ]},
          { label: "Headers\n& Footers", level: "basic", docs: "search", videos: [
            yt("5gtqAU4XWQE", "Headers and Footers")
          ]},
          { label: "Watermarks\n& Stamps", level: "basic", docs: "search", videos: [
            yt("6jcxcH-EtRg", "Easily Add Watermarks to a PDF"),
            yt("tIU7zquCAaU", "How to Add Watermarks to a PDF Document")
          ]},
          { label: "Bates\nNumbering", level: "advanced", docs: "search" }
        ]},
        { title: "Annotate & Comment", tiles: [
          { label: "Highlighting\n& Markup", level: "basic", docs: "search", videos: [
            yt("MErh1pMfCNY", "Add Comments and Markup to a PDF"),
            yt("zjUiZSriDcI", "How to Add Markups to a PDF Document")
          ]},
          { label: "Sticky Notes\n& Comments", level: "basic", docs: "search", videos: [
            yt("oi10l-rKlpk", "How to Add Comments to a PDF Document")
          ]},
          { label: "Drawing\nTools", level: "basic", docs: "search" },
          { label: "Text\nCallouts", level: "basic", docs: "search" },
          { label: "Comment\nSummary", level: "basic", docs: "search", videos: [
            yt("mckkREU3AkE", "Manage Comments in Power PDF"),
            yt("qZuC-OfgaY0", "How to Manage and Review Comments in a PDF Document")
          ]},
          { label: "Shared\nReview", level: "advanced", docs: "search", videos: [
            yt("9RT_3FUzpak", "How to Collaborate on a PDF in Real-Time")
          ]},
          { label: "Measurement\nTool", level: "advanced", docs: "search", videos: [
            yt("EwQ_2FdrtcQ", "Measurement Tool in Power PDF")
          ]}
        ]},
        { title: "Compare & Assemble", tiles: [
          { label: "Document\nComparison", level: "advanced", docs: "search", videos: [
            yt("yV4qVfHPs-s", "Document Comparison in Power PDF", 502)
          ]},
          { label: "Merge & Split\nPDFs", level: "basic", docs: "search", videos: [
            yt("1QhXCRpqYb8", "How to Combine Pages from Multiple PDFs")
          ]},
          { label: "Combine\nFiles", level: "basic", docs: "search", videos: [
            yt("OE6HYAEHxBU", "Combine all open PDFs"),
            yt("R3U44U8cjUo", "How to Combine All Open PDF Files into One PDF")
          ]},
          { label: "Drag & Drop\nAssembly", level: "basic", docs: "search", videos: [
            yt("dJNHlf7VMvY", "Document Assembly with Power PDF")
          ]},
          { label: "Portfolio\nCreation", level: "advanced", docs: "search" },
          { label: "Bookmarks\n& TOC", level: "basic", docs: "search", videos: [
            yt("Jw5T_D2VSXc", "Bookmarks in Power PDF")
          ]}
        ]}
      ]
    },

    /* ---------------- SECURITY & COMPLIANCE ---------------- */
    {
      title: "Security & Compliance", color: "#FF6D69",
      groups: [
        { title: "Protect", tiles: [
          { label: "Password\nProtection", level: "basic", docs: "search", videos: [
            yt("XSNRhyNIjjs", "Setting a Password on a PDF"),
            yt("-9Yy6pR0PCA", "How to Password Protect PDF Documents")
          ]},
          { label: "AES 256-bit\nEncryption", level: "basic", docs: DS + "/help/PowerPDF_help/PowerPDF_help/c_passwordsecuritysialobox.html" },
          { label: "Certificate\nSecurity", level: "basic", docs: "search", videos: [
            yt("q_iHdXSON-c", "How to Export a Certificate for Your PDFs"),
            yt("2Hcyz4bQgi8", "How to Import a Certificate to Trusted Identities")
          ]},
          { label: "DRM &\nPermissions", level: "advanced", docs: "search" },
          { label: "Microsoft Purview\nIntegration", level: "advanced", docs: "search" },
          { label: "Secure\nViewing", level: "advanced", docs: "search" }
        ]},
        { title: "Redact & Sanitize", tiles: [
          { label: "Search &\nRedact", level: "basic", docs: "search", videos: [
            yt("T8J6sHqU9VM", "Redacting Sensitive Information from a PDF"),
            yt("QCPsv1A1lG0", "How to Redact Sensitive Information from PDF Documents")
          ]},
          { label: "Metadata\nRemoval", level: "basic", docs: "search", videos: [
            yt("-cRBiSwJbTs", "Redact Sensitive Information & Remove Metadata (Mac)")
          ]},
          { label: "Pattern\nRedaction", level: "advanced", docs: "search", videos: [
            yt("0kwEG6PbADA", "Find Information with Pattern Search (Mac)")
          ]},
          { label: "Hidden Data\nRemoval", level: "advanced", docs: "search" },
          { label: "Sanitize\nDocument", level: "advanced", docs: "search" },
          { label: "Redaction\nProfiles", level: "advanced", docs: "search" }
        ]},
        { title: "Accessibility", tiles: [
          { label: "PDF/UA\nCompliance", level: "advanced", docs: "search" },
          { label: "PDF/UA-2\nSupport", level: "advanced", docs: "search" },
          { label: "WCAG 2.1 AA", level: "advanced", docs: "search" },
          { label: "Auto Reading\nOrder Tags", level: "advanced", docs: "search" },
          { label: "Accessibility\nChecker", level: "advanced", docs: "search" },
          { label: "Alt Text &\nTable Tags", level: "advanced", docs: "search" }
        ]}
      ]
    },

    /* ---------------- COLLABORATION & CLOUD ---------------- */
    {
      title: "Collaboration & Cloud", color: "#9DDDF9",
      groups: [
        { title: "Cloud Editor", tiles: [
          { label: "Browser-Based\nEditing", level: "advanced", docs: "cloud", videos: [
            yt("Iq-U0Y9T7_I", "Power PDF Cloud Editor"),
            dc("power-pdf-cloud-editor-overview", "Power PDF Cloud Editor overview (Demo Center)")
          ]},
          { label: "No Install\nRequired", level: "advanced", docs: "cloud" },
          { label: "Real-Time\nCollaboration", level: "advanced", docs: "cloud", videos: [
            yt("IJXsqJNAf14", "Power PDF Cloud Collaboration"),
            yt("9RT_3FUzpak", "How to Collaborate on a PDF in Real-Time")
          ]},
          { label: "OneDrive &\nGoogle Drive", level: "advanced", docs: "cloud", videos: [
            yt("rqohHe8KTGo", "OneDrive connector", 319)
          ]},
          { label: "Cross-Device\nAccess", level: "advanced", docs: "cloud" },
          { label: "Zero Data\nRetention", level: "advanced", docs: "infosec" }
        ]},
        { title: "Microsoft 365 & DMS", tiles: [
          { label: "Teams\nIntegration", level: "advanced", docs: "search", videos: [
            yt("EZU2rXEHpBg", "Power PDF Teams Integration")
          ]},
          { label: "SharePoint\nConnector", level: "advanced", docs: "sharepoint" },
          { label: "MS Office\nRibbon Plugin", level: "basic", docs: "search", videos: [
            yt("k1u3VCkm8mg", "Create a PDF from MS Office Apps")
          ]},
          { label: "Windows\nExplorer", level: "basic", docs: "search", videos: [
            yt("XZonLXg2RMk", "Create PDF from Windows Desktop"),
            yt("hFubL2WuieE", "How to Create a PDF from Windows Desktop")
          ]},
          { label: "Outlook\nIntegration", level: "advanced", docs: "search" },
          { label: "iManage\nConnector", level: "advanced", docs: "search", videos: [
            yt("-m7LQZzvGzY", "iManage connector demo")
          ]},
          { label: "NetDocuments\nConnector", level: "advanced", docs: "search", videos: [
            yt("NnIa20BkPtQ", "NetDocuments connector demo")
          ]}
        ]}
      ]
    },

    /* ---------------- DIGITAL SIGNATURES ---------------- */
    {
      title: "Digital Signatures", color: "#D030E8", under: "Security & Compliance",
      groups: [
        { title: "Digital Signature", tiles: [
          { label: "Digital\nSignatures", level: "basic", docs: "search", videos: [
            yt("KXGUHGyyelc", "How to Create a Digital Identity or Certificate"),
            yt("FIZoYF8DmjQ", "Create & Apply a Personal Signature Stamp (Mac)")
          ]},
          { label: "SignDoc\nIntegration", level: "basic", docs: "search", videos: [
            yt("1snUBNuCB6E", "Send for signature using Tungsten SignDoc from Power PDF"),
            yt("7QqESmwpWLE", "Using SignDOC with Power PDF"),
            dc("an-introduction-to-tungsten-signdoc-long", "An Introduction to Tungsten SignDOC (Demo Center)")
          ]},
          { label: "DocuSign\nIntegration", level: "basic", docs: "search", videos: [
            yt("Woq-zwvE50M", "Send a PDF for Signature Using a Cloud Service and Power PDF")
          ]},
          { label: "emSigner\nIntegration", level: "basic", docs: "search", videos: [
            yt("W0GJ3-fgMzE", "Power PDF emSigner Integration")
          ]},
          { label: "Validate\nSignature", level: "advanced", docs: "search", search: "validate signature", videos: [
            yt("Ad5HxRTlmyY", "How to Validate a Digital Signature")
          ]}
        ]}
      ]
    },

    /* ---------------- AI & EXTENSIBILITY ---------------- */
    {
      title: "AI & Extensibility", color: "#FFC600",
      groups: [
        { title: "AI Copilot", tiles: [
          { label: "AI Document\nSummary", level: "advanced", docs: "search", videos: [
            yt("yV4qVfHPs-s", "Copilot in Power PDF", 622)
          ]},
          { label: "AI Q&A\non Document", level: "advanced", docs: "search", videos: [
            yt("yV4qVfHPs-s", "Copilot in Power PDF", 622)
          ]},
          { label: "AI\nRedaction", level: "advanced", docs: "search", videos: [
            yt("ggq28-XPqQI", "AI Redaction and Document Repository")
          ]},
          { label: "AI Document\nExplanation", level: "advanced", docs: "search", videos: [
            yt("yV4qVfHPs-s", "Copilot in Power PDF", 622)
          ]},
          { label: "BYO API Key\n(OpenAI/Azure)", level: "implementation", docs: "search", videos: [
            dc("introduction-to-power-pdf-copilot-configuration-management", "Power PDF Copilot Configuration (Demo Center)")
          ]},
          { label: "Local Data\nControl", level: "advanced", docs: "search" }
        ]},
        { title: "SDK & Integrations", tiles: [
          { label: "Connector\nSDK (.NET)", level: "implementation", docs: "sdk" },
          { label: "Automation\nInterface (OLE)", level: "implementation", docs: "automation", videos: [
            dc("power-pdf-automation-interface", "Power PDF Automation Interface (Demo Center)")
          ]},
          { label: "JavaScript\nAPI", level: "implementation", docs: "js" },
          { label: "Command\nLine Interface", level: "implementation", docs: "automation" },
          { label: "Custom\nConnectors", level: "implementation", docs: "sdk" },
          { label: "Make.com\nIntegration", level: "implementation", docs: "search" }
        ]}
      ]
    },

    /* ---------------- DEPLOYMENT & LICENSING ---------------- */
    {
      title: "Deployment & Licensing", color: "linear-gradient(90deg, #00A0FB, #D030E8)",
      groups: [
        { title: "Deployment", tiles: [
          { label: "MSI/GPO\nDeploy", level: "implementation", docs: "network" },
          { label: "Intune\nDeployment", level: "implementation", docs: "network", videos: [
            dc("deploying-power-pdf-through-microsoft-intune", "Deploying Power PDF through Microsoft Intune (Demo Center)")
          ]},
          { label: "Customization\nKit", level: "implementation", docs: "network", videos: [
            dc("using-power-pdf-customization-kit", "Using the Power PDF Customization Kit (Demo Center)")
          ]},
          { label: "Citrix &\nTerminal Server", level: "implementation", docs: "network" },
          { label: "ARM Native\nSupport", level: "implementation", docs: "specs" },
          { label: "64-bit\nArchitecture", level: "implementation", docs: "specs" }
        ]},
        { title: "Licensing", tiles: [
          { label: "CLS Tenant\nCreation", level: "implementation", docs: "cls", videos: [
            dc("how-to-register-a-power-pdf-license-on-cloud-license-admin-portal", "Register a Power PDF license on the Cloud License Admin Portal (Demo Center)")
          ]},
          { label: "Entra ID\nProvisioning", level: "implementation", docs: "cls", videos: [
            dc("cloud-license-admin-portal-how-to-connect-to-entra-id", "Cloud License Admin Portal: connect to Entra ID (Demo Center)")
          ]},
          { label: "Network\nLicense Server", level: "implementation", docs: "network", videos: [
            dc("power-pdf-licence-server-v6-5-0-r2-overview", "Power PDF License Server v6.5.0 R2 overview (Demo Center)")
          ]},
          { label: "Printix.net\nSelf-Service", level: "implementation", docs: "cls" },
          { label: "Editions &\nLicense Types", level: "implementation", docs: "editions" }
        ]},
        { title: "Support", tiles: [
          { label: "Log Collection\nfor Support", level: "implementation", docs: "search", videos: [
            dc("powerpdf-log-collection", "Power PDF log collection for Support (Demo Center)")
          ]},
          { label: "Security &\nInfoSec Primer", level: "implementation", docs: "infosec" },
          { label: "Contact\nSupport", level: "implementation", docs: "https://knowledge.tungstenautomation.com/bundle/z-kb-articles-salesforce2/page/21646.html" },
          { label: "ISO + SOC\nCertification", level: "implementation", docs: "https://trust.tungstenautomation.com/" }
        ]}
      ]
    }
  ],

  stats: ["15M+ Users Worldwide", "30+ Years of PDF R&D", "100+ Supported Formats", "50+ Languages", "ISO 32000 Compliant"]
};
