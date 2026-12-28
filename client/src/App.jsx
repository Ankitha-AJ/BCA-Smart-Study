import { useState, useRef } from "react";
import { convertToHtml } from "mammoth";
import "./App.css";
import syllabus from "./data/syllabus";

const importantDocuments = {
  1: {
    "Computer Architecture": "COMPUTER ARCHITECTURE1imp.docx",
    "Discrete Structure": "DISCRETE STRUCTURE1 imp.docx",
    "Problem Solving Technique": "PROBLEM SOLVING TECHNIQUE1imp.docx",
  },
  2: {
    "Data Structure": "DATA STRUCTURE2imp.docx",
    "Object Oriented Programming Using Java": "OBJECT ORIENTED PROGRAMMING USING JAVA2imp.docx",
    "Operating Systems": "OPERATING SYSTEMS2imp.docx",
  },
  3: {
    "Computer Networks": "COMPUTER NETWORKS3.docx",
    "Cyber Security": "CYBER SECURITY3imp.docx",
    "Database Management System (DBMS)": "DATABASE MANAGEMENT SYSTEM3imp.docx",
    "Python Programming": "PYTHON PROGRAMMING3imp.docx",
  },
  4: {
    "Artificial Intelligence": "ARTIFICIAL INTELLIGENCE4imp.docx",
    "Design and Analysis of Algorithms": "DESIGN AND ANALYSIS OF ALGORITHMS4imp.docx",
    "Ethical Hacking": "ETHICAL HACKING4imp.docx",
    "Internet Technologies": "INTERNET TECHNOLOGIES4imp.docx",
  },
  5: {
    "Cryptography and Network Security": "CNS5IMP.docx",
    "Data Analytics": "DATA ANALYTICS5imp.docx",
    "Quantitative Techniques": "Qt5IMP.docx",
    "Software Engineering": "SE5IMP.docx",
    "Web Programming": "WEB PROGRAMMING5imp.docx",
  },
  6: {
    "Cloud Computing": "CC6IMP.docx",
    "Data Mining": "DATA MINING 6IMP.docx",
    "Machine Learning": "ML6IMP.docx",
    "Theory of Computation": "Theory of Computation6IMP.docx",
  },
};

const notesData = {
  1: {
    "Discrete Structure": [
      "1DS unit 1.docx",
      "1DS Unit 2.docx",
      "1DS UNIT 3.docx",
      "1DS unit 4.docx",
    ],
    "Problem Solving Technique": [
      "1PST Unit 1.docx",
      "1PST Unit 2.docx",
      "1PST Unit 3.docx",
      "1PST Unit 4.docx",
    ],
    "Computer Architecture": [
      "1CA Unit 1.docx",
      "1CA unit 2.docx",
      "1CA unit 3.docx",
      "1CA unit 4.docx",
    ],
  },
  2: {
    "Data Structure": [
      "2Data_Structures_Unit_I-v2.pdf",
      "2BCA_Data_Structures_Unit_II.pdf",
      "2BCA_Data_Structures_Unit_III.pdf",
      "2Data_Structures_Unit_IV (1).pdf",
    ],
    "Object Oriented Programming Using Java": [
      "2BCA_Java_Programming_Unit_I.pdf",
      "2Java_Programming_Unit_2.pdf",
      "2Java_Programming_Unit_3.pdf",
      "2Java_Programming_Unit_4.pdf",
    ],
    "Operating Systems": [
      "1Operating_System_Unit_1_Topics_Only.pdf",
      "Operating_System_Unit_II.pdf",
      "2Operating_System_Unit_III.pdf",
      "2Operating_System_Unit_IV.pdf",
    ],
  },
  3: {
    "Computer Networks": [
      "3_CN_unit_!.docx",
      "3_CN_unit_2.docx",
      "3_CN_unit_3.docx",
      "3_CN_unit_4.docx",
    ],
    "Cyber Security": [
      "3_CYBER_SECURITY_unit_1.docx",
      "3_CYBER_SECURITY_unit_2.docx",
    ],
    "Database Management System": [
      "3_dbms_unit.docx",
      "3_dbms_unit_2.docx",
      "3_dbms_unit_3.docx",
      "3_dbms_unit_4.docx",
    ],
    "Python Programming": [
      "3_python_unit_1.docx",
      "3_python_unit_2.docx",
      "3_python_unit_3.docx",
      "3_python_unit_4.docx",
    ],
  },
  4: {
    "Artificial Intelligence": [
      "4_ARTIFICIAL_INTELLIGENCE_unit_1.docx",
      "4_ARTIFICIAL_INTELLIGENCE_unit_2.docx",
      "4_ARTIFICIAL_INTELLIGENCE_unit_3.docx",
      "4_ARTIFICIAL_INTELLIGENCE_unit_4.docx",
    ],
    "Design and Analysis of Algorithms": [
      "4_ADA_unit_1.docx",
      "4_ADA_unit_2.docx",
      "4_ADA_unit_3.docx",
      "4_ADA_unit_4.docx",
    ],
    "Ethical Hacking": [
      "4_ethical_hacking_unit_1.docx",
      "4_ethical_hacking_unit_2.docx",
    ],
    "Internet Technologies": [
      "4_INTERNET_TECHNOLOGIES_unit_1.docx",
      "4_INTERNET_TECHNOLOGIES_unit_2.docx",
      "4_INTERNET_TECHNOLOGIES_unit_3.docx",
      "4_INTERNET_TECHNOLOGIES_unit_4.docx",
    ],
  },
  5: {
    "Cryptography and Network Security": [
      "5Cryptography_and_Network_Security_Unit_I.pdf",
      "5Cryptography_Unit_II_Classical_Encryption_Techniques.pdf",
      "5Cryptography_Unit_3_Symmetric_Key_Cryptography.pdf",
      "5Cryptography_and_Network_Security_Unit_4_Notes.pdf",
    ],
    "Data Analytics": [
      "5_DA_unit1.pdf",
      "5_DA_unit2.pdf",
      "5_DA_unit3.pdf",
      "5_DA_unit4.pdf",
    ],
    "Quantitative Techniques": [
      "5Quantitative_Techniques_Unit_1_Detailed_Notes.pdf",
      "5Quantitative_Techniques_Unit_2_Notes.pdf",
      "5Quantitative_Techniques_Unit_III.pdf",
    ],
    "Software Engineering": [
      "5Software_Engineering_Unit_I.pdf",
      "5Software_Engineering_Unit_II.pdf",
      "5Software_Engineering_Unit_III-v2.pdf",
      "5Software_Engineering_Unit_IV-v2.pdf",
    ],
    "Web Programming": [
      "5_WP_unit1.pdf",
      "5_WP_unit2.pdf",
      "5_WP_unit3.pdf",
      "5_WP_unit4.pdf",
    ],
  },
  6: {
    "Cloud Computing": [
      "6CC Unit 1.docx",
      "6CC unit 2.docx",
      "6CC unit 3.docx",
      "6CC unit 4.docx",
    ],
    "Data Mining": [
      "6DM Unit 1.docx",
      "6DM Unit 2.docx",
      "6DM unit 3.docx",
      "6DM Unit 4.docx",
    ],
    "Machine Learning": [
      "6ML Unit 1.docx",
      "6ML Unit 2.docx",
      "6ML Unit 3.docx",
      "6ML unit 4.docx",
    ],
    "Theory of Computation": [
      "6TC Unit 1.docx",
      "6TC Unit 2.docx",
      "6TC unit 3.docx",
      "6TC unit 4.docx",
    ],
  },
};

function App() {
  const [page, setPage] = useState("home");
  const [docxPreview, setDocxPreview] = useState("");
const [docxLoading, setDocxLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [selectedSemester, setSelectedSemester] = useState("1");
  const [selectedSubject, setSelectedSubject] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState(null);

  const [completedTopics, setCompletedTopics] = useState(() => {
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");
  const key = `completedTopics_${savedUser?.email || "guest"}`;
  return JSON.parse(localStorage.getItem(key) || "{}");
});
  const [documentSemester, setDocumentSemester] = useState("1");
  const [documentSubject, setDocumentSubject] = useState("");

  const [diagramSemester, setDiagramSemester] = useState("1");
  const [diagramSubject, setDiagramSubject] = useState("");

  const [completedDiagrams, setCompletedDiagrams] = useState(() =>
    JSON.parse(localStorage.getItem("completedDiagrams") || "{}")
  );

  const [notesSemester, setNotesSemester] = useState("1");
  const [notesSubject, setNotesSubject] = useState("");
  const studyMaterialRef = useRef(null);

const openStudyTopic = (topic, unit) => {
  setSelectedTopic({
    name: topic,
    unit: unit,
  });

  setTimeout(() => {
    studyMaterialRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, 200);
};

  const API = "https://bca-smart-study-api.onrender.com/api/auth";

  const semesters = Object.keys(syllabus);
  const subjects = syllabus[selectedSemester] || [];
  const currentSubject = subjects[selectedSubject];

  const documentSubjects = Object.keys(
    importantDocuments[documentSemester] || {}
  );

  const selectedDocument =
    importantDocuments[documentSemester]?.[documentSubject];

  const documentPath = selectedDocument
    ? "/important-documents/s%20" +
      documentSemester +
      "/" +
      encodeURIComponent(selectedDocument)
    : "";

  const diagramSubjects = syllabus[diagramSemester] || [];

  const currentDiagramSubject = diagramSubjects.find(
    (subject) => subject.name === diagramSubject
  );

  const diagramItems = currentDiagramSubject
    ? currentDiagramSubject.units.flatMap((unit, unitIndex) =>
        unit.topics.map((topic, topicIndex) => ({
          name: topic,
          unit: unit.title,
          key:
            diagramSemester +
            "-" +
            diagramSubject +
            "-" +
            unitIndex +
            "-" +
            topicIndex,
        }))
      )
    : [];

  const totalTopics = Object.values(syllabus).reduce(
    (total, semesterSubjects) =>
      total +
      semesterSubjects.reduce(
        (sum, subject) =>
          sum +
          subject.units.reduce(
            (unitSum, unit) => unitSum + unit.topics.length,
            0
          ),
        0
      ),
    0
  );

  const completedCount = Object.keys(completedTopics).filter(
    (key) => completedTopics[key]
  ).length;

  const progress = totalTopics
    ? Math.round((completedCount / totalTopics) * 100)
    : 0;

  const toggleTopic = (key) => {
  const updated = {
    ...completedTopics,
    [key]: !completedTopics[key],
  };

  setCompletedTopics(updated);

  localStorage.setItem(
    `completedTopics_${user?.email || "guest"}`,
    JSON.stringify(updated)
  );
};

  const toggleDiagram = (key) => {
    const updated = {
      ...completedDiagrams,
      [key]: !completedDiagrams[key],
    };

    setCompletedDiagrams(updated);
    localStorage.setItem(
  `completedDiagrams_${user?.email || "guest"}`,
  JSON.stringify(updated)
);
  };

  const goHomeSection = (id) => {
    setPage("home");

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const openResource = (destination) => {
    if (!user) {
      setPage("login");
      setMessage("");
      return;
    }

    setPage(destination);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Please wait...");

    try {
      const endpoint = page === "signup" ? "register" : "login";

      const body =
        page === "signup"
          ? { name, email, password }
          : { email, password };

      const response = await fetch(API + "/" + endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong");
        return;
      }

      if (page === "signup") {
        setMessage("Registration successful! Please login.");
        setPage("login");
        setName("");
        setPassword("");
      } else {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);
        setCompletedTopics(
  JSON.parse(
    localStorage.getItem(`completedTopics_${data.user.email}`) || "{}"
  )
);

setCompletedDiagrams(
  JSON.parse(
    localStorage.getItem(`completedDiagrams_${data.user.email}`) || "{}"
  )
);
        setPage("dashboard");
        setMessage("");
        setPassword("");
      }
    } catch {
      setMessage("Cannot connect to server. Please try again.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setCompletedTopics({});
setCompletedDiagrams({});
    setPage("home");
  };
const openDocxPreview = async (filePath) => {
  try {
    setDocxLoading(true);
    setDocxPreview("");

    const response = await fetch(filePath);

    if (!response.ok) {
      throw new Error("Could not load document");
    }

    const arrayBuffer = await response.arrayBuffer();

    const result = await convertToHtml({
  arrayBuffer,
});

    setDocxPreview(result.value);
  } catch (error) {
    alert("Unable to preview this Word document.");
    console.error(error);
  } finally {
    setDocxLoading(false);
  }
};
  return (
    <div className="app-wrapper">
      {/* NAVIGATION */}
      <nav className="navbar">
        <button className="brand-logo" onClick={() => setPage("home")}>
          <span className="brand-icon">🎓</span>
          <span>
            BCA <strong>SMART STUDY</strong>
            <small>LEARN • PRACTICE • SUCCEED</small>
          </span>
        </button>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => goHomeSection("about")}>About</button>
          <button onClick={() => goHomeSection("semesters")}>Semesters</button>
          <button onClick={() => goHomeSection("resources")}>Resources</button>
          <button onClick={() => goHomeSection("contact")}>Contact</button>

          {user && (
            <button onClick={() => setPage("dashboard")}>Dashboard</button>
          )}
        </div>

        <div className="nav-account">
          {user ? (
            <>
              <span className="welcome-user">Hi, {user.name}</span>
              <button className="login-btn" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => {
                  setPage("login");
                  setMessage("");
                }}
              >
                Login
              </button>

              <button
                className="signup-btn"
                onClick={() => {
                  setPage("signup");
                  setMessage("");
                }}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <div className="new-home">
          {/* HERO */}
          <section className="home-hero" id="home">
            <div className="hero-left">
              <span className="home-tag">
                🎓 YOUR PERSONAL BCA LEARNING COMPANION
              </span>

              <h1>
                Your Journey.
                <br />
                Your Knowledge.
                <br />
                <span>Your Success.</span>
              </h1>

              <p>
                Everything you need for your BCA journey in one place.
                Explore semester-wise subjects, access study notes,
                prepare important questions and track your progress.
              </p>

              <div className="hero-buttons">
                <button
                  className="home-primary"
                  onClick={() => setPage(user ? "dashboard" : "signup")}
                >
                  {user ? "Continue Learning →" : "Start Learning →"}
                </button>

                <button
                  className="home-secondary"
                  onClick={() => goHomeSection("about")}
                >
                  Explore More ↓
                </button>
              </div>

              <div className="home-stats">
                <div>
                  <strong>06</strong>
                  <span>Semesters</span>
                </div>
                <div>
                  <strong>24+</strong>
                  <span>Subjects</span>
                </div>
                <div>
                  <strong>100+</strong>
                  <span>Topics</span>
                </div>
              </div>
            </div>

            <aside className="hero-aside">
              <div className="aside-logo">🎓</div>
              <span className="aside-label">WELCOME TO</span>
              <h2>BCA SMART STUDY</h2>
              <p>Your academic companion for smarter preparation.</p>

              <div className="aside-item">📚 Subject-wise Study Notes</div>
              <div className="aside-item">⭐ Important Questions</div>
              <div className="aside-item">📊 Diagram Revision</div>
              <div className="aside-item">📈 Learning Progress</div>

              <div className="aside-bottom">
                Small steps every day lead to big achievements.
              </div>
            </aside>
          </section>

          {/* ABOUT */}
          <section className="home-about" id="about">
            <div className="section-heading">
              <span className="home-tag">ABOUT OUR PLATFORM</span>
              <h2>Learning Made <span>Simpler</span></h2>
              <p>
                A dedicated study space designed to make your BCA
                learning experience organised, accessible and effective.
              </p>
            </div>

            <div className="about-grid">
              <article className="about-card">
                <div>🎯</div>
                <h3>Learn with Purpose</h3>
                <p>
                  Follow your syllabus and study topics semester by semester.
                </p>
              </article>

              <article className="about-card">
                <div>📖</div>
                <h3>Find Your Materials</h3>
                <p>
                  Access subject-wise notes and important questions
                  whenever you need them.
                </p>
              </article>

              <article className="about-card">
                <div>🌟</div>
                <h3>Track Your Growth</h3>
                <p>
                  Mark completed topics and keep track of your learning progress.
                </p>
              </article>
            </div>
          </section>

          {/* SEMESTERS */}
          <section className="home-section" id="semesters">
            <div className="section-heading">
              <span className="home-tag">YOUR ACADEMIC JOURNEY</span>
              <h2>Explore All <span>Semesters</span></h2>
              <p>Choose a semester and continue your learning journey.</p>
            </div>

            <div className="semester-grid">
              {semesters.map((semester, index) => (
                <button
                  className="semester-card"
                  key={semester}
                  onClick={() => {
                    setSelectedSemester(semester);
                    setSelectedSubject(0);
                    setSelectedTopic(null);
                    setPage(user ? "dashboard" : "login");
                  }}
                >
                  <span className="semester-number">
                    0{index + 1}
                  </span>
                  <span className="semester-icon">📚</span>
                  <h3>Semester {semester}</h3>
                  <p>
                    {(syllabus[semester] || []).length} Subjects
                  </p>
                  <span className="semester-link">Explore Semester →</span>
                </button>
              ))}
            </div>
          </section>

          {/* ADDITIONAL RESOURCES */}
          <section className="home-section resources-section" id="resources">
            <div className="section-heading">
              <span className="home-tag">STUDY SMARTER</span>
              <h2>Explore Learning <span>Resources</span></h2>
              <p>
                Your essential academic resources, organised in one place.
              </p>
            </div>

            <div className="resource-grid">
              <button
                className="resource-card"
                onClick={() => openResource("studyNotes")}
              >
                <span>📚</span>
                <h3>Study Notes</h3>
                <p>Access unit-wise notes for your subjects.</p>
                <strong>Explore Notes →</strong>
              </button>

              <button
                className="resource-card"
                onClick={() => openResource("importantQuestions")}
              >
                <span>⭐</span>
                <h3>Important Questions</h3>
                <p>Download your subject-wise question documents.</p>
                <strong>Explore Questions →</strong>
              </button>

              <button
                className="resource-card"
                onClick={() => openResource("importantDiagrams")}
              >
                <span>📊</span>
                <h3>Important Diagrams</h3>
                <p>Use the syllabus-based visual revision checklist.</p>
                <strong>Explore Diagrams →</strong>
              </button>

              <button
                className="resource-card"
                onClick={() => openResource("dashboard")}
              >
                <span>📘</span>
                <h3>My Syllabus</h3>
                <p>Explore subjects, units and topics.</p>
                <strong>View Syllabus →</strong>
              </button>

              <button
                className="resource-card"
                onClick={() => openResource("dashboard")}
              >
                <span>📈</span>
                <h3>Learning Progress</h3>
                <p>Keep track of your completed study topics.</p>
                <strong>Track Progress →</strong>
              </button>

              <button
                className="resource-card"
                onClick={() => openResource("dashboard")}
              >
                <span>📝</span>
                <h3>Exam Preparation</h3>
                <p>Organise your study using your learning dashboard.</p>
                <strong>Get Started →</strong>
              </button>
            </div>
          </section>

          {/* WHY CHOOSE US */}
          <section className="home-why">
            <div className="section-heading">
              <span className="home-tag">WHY BCA SMART STUDY?</span>
              <h2>Everything in <span>One Place</span></h2>
            </div>

            <div className="why-list">
              <div>✓ Semester-wise learning materials</div>
              <div>✓ Subject-wise study resources</div>
              <div>✓ Easy access to important documents</div>
              <div>✓ Personal learning progress tracking</div>
              <div>✓ Simple and student-friendly experience</div>
            </div>
          </section>

          {/* CALL TO ACTION */}
          <section className="home-cta">
            <span>YOUR FUTURE STARTS HERE</span>
            <h2>Ready to Make Your Learning Smarter?</h2>
            <p>
              Join BCA SMART STUDY and organise your academic journey.
            </p>
            <button
              className="home-primary"
              onClick={() => setPage(user ? "dashboard" : "signup")}
            >
              {user ? "Go to Dashboard →" : "Create Your Account →"}
            </button>
          </section>

          {/* FOOTER */}
          <footer className="home-footer" id="contact">
            <div className="footer-grid">
              <div className="footer-brand">
                <h2>🎓 BCA <span>SMART STUDY</span></h2>
                <p>
                  Your personal learning companion. Learn, practise
                  and prepare for your BCA journey with confidence.
                </p>
              </div>

              <div>
                <h3>Quick Links</h3>
                <button onClick={() => setPage("home")}>Home</button>
                <button onClick={() => goHomeSection("about")}>About Us</button>
                <button onClick={() => goHomeSection("semesters")}>Semesters</button>
                <button onClick={() => goHomeSection("resources")}>Resources</button>
              </div>

              <div>
                <h3>Learning</h3>
                <button onClick={() => openResource("studyNotes")}>Study Notes</button>
                <button onClick={() => openResource("importantQuestions")}>Important Questions</button>
                <button onClick={() => openResource("importantDiagrams")}>Important Diagrams</button>
                <button onClick={() => openResource("dashboard")}>My Dashboard</button>
              </div>

              <div>
                <h3>Get Started</h3>
                <p>Make every study session count.</p>
                <button
                  className="footer-start"
                  onClick={() => setPage(user ? "dashboard" : "signup")}
                >
                  Start Learning →
                </button>
              </div>
            </div>

            <div className="footer-bottom">
              <p>© 2026 BCA SMART STUDY. All Rights Reserved.</p>
              <p>Learn • Practice • Succeed</p>
            </div>
          </footer>
        </div>
      )}

      {/* DASHBOARD */}
      {page === "dashboard" && user && (
        <main className="study-dashboard">
          <div className="dashboard-heading">
            <span className="tag">YOUR LEARNING SPACE</span>
            <h1>Welcome back, {user.name}!</h1>
            <p>Choose your semester and continue learning.</p>
          </div>

          <div className="overall-progress">
            <h3>Your Overall Progress</h3>
            <h2>{progress}%</h2>
            <div className="bar">
              <div style={{ width: progress + "%" }}></div>
            </div>
            <p>{completedCount} of {totalTopics} topics completed</p>
          </div>

          <div className="study-selectors">
            <button className="main-btn" onClick={() => {
              setDocumentSemester("1");
              setDocumentSubject("");
              setPage("importantQuestions");
            }}>
              ⭐ Important Questions
            </button>

            <button className="main-btn" onClick={() => {
              setDiagramSemester("1");
              setDiagramSubject("");
              setPage("importantDiagrams");
            }}>
              📊 Important Diagrams
            </button>

            <button className="main-btn" onClick={() => {
              setNotesSemester("1");
              setNotesSubject("");
              setPage("studyNotes");
            }}>
              📚 Study Notes
            </button>
          </div>

          <div className="study-selectors">
            <div>
              <label>Select Semester</label>
              <select value={selectedSemester} onChange={(e) => {
                setSelectedSemester(e.target.value);
                setSelectedSubject(0);
                setSelectedTopic(null);
              }}>
                {semesters.map((semester) => (
                  <option key={semester} value={semester}>
                    Semester {semester}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Select Subject</label>
              <select value={selectedSubject} onChange={(e) => {
                setSelectedSubject(Number(e.target.value));
                setSelectedTopic(null);
              }}>
                {subjects.map((subject, index) => (
                  <option key={subject.code} value={index}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {currentSubject && (
            <section className="subject-content">
              <div className="subject-heading">
                <span>{currentSubject.code}</span>
                <h2>{currentSubject.name}</h2>
                <p>Study unit by unit and mark topics as completed.</p>
              </div>

              {currentSubject.units.map((unit, unitIndex) => (
                <div className="unit-card" key={unitIndex}>
                  <h3>Unit {unitIndex + 1}: {unit.title}</h3>

                  {unit.topics.map((topic, topicIndex) => {
                    const topicKey =
                      selectedSemester + "-" +
                      currentSubject.code + "-" +
                      unitIndex + "-" + topicIndex;

                    return (
                      <div className="topic-row" key={topicKey}>
                        <input
                          type="checkbox"
                          checked={!!completedTopics[topicKey]}
                          onChange={() => toggleTopic(topicKey)}
                        />
                        <span>{topic}</span>
                        <button
  className="topic-open"
  onClick={() => openStudyTopic(topic, unit.title)}
>
  Study →
</button>
                      </div>
                    );
                  })}
                </div>
              ))}

              {selectedTopic && (
                <div className="study-material" ref={studyMaterialRef}>
                  <button onClick={() => setSelectedTopic(null)}>
                    ← Back to Topics
                  </button>
                  <h2>{selectedTopic.name}</h2>
                  <p>{currentSubject.name} | {selectedTopic.unit}</p>
                  <h3>Study Material</h3>
                  <button className="topic-open" onClick={() => {
                    setNotesSemester(selectedSemester);
                    setNotesSubject(
                      Object.keys(notesData[selectedSemester] || {}).find(
                        (subject) =>
                          subject.toLowerCase() ===
                          currentSubject.name.toLowerCase()
                      ) || ""
                    );
                    setPage("studyNotes");
                  }}>
                    📚 Open Subject Notes
                  </button>
                </div>
              )}
            </section>
          )}
        </main>
      )}

      {/* STUDY NOTES */}
      {page === "studyNotes" && user && (
        <main className="study-dashboard">
          <button className="topic-open" onClick={() => setPage("dashboard")}>
            ← Back to Dashboard
          </button>

          <div className="dashboard-heading">
            <span className="tag">LEARNING MATERIAL</span>
            <h1>📚 Study Notes</h1>
            <p>Access your subject-wise notes for all six semesters.</p>
          </div>

          <div className="study-selectors">
            <div>
              <label>Select Semester</label>
              <select value={notesSemester} onChange={(e) => {
                setNotesSemester(e.target.value);
                setNotesSubject("");
              }}>
                {Object.keys(notesData).map((semester) => (
                  <option key={semester} value={semester}>
                    Semester {semester}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Select Subject</label>
              <select value={notesSubject} onChange={(e) => setNotesSubject(e.target.value)}>
                <option value="">Choose Subject</option>
                {Object.keys(notesData[notesSemester] || {}).map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
          </div>

          {notesSubject ? (
            <div className="unit-card">
              <h2>{notesSubject}</h2>
              <p>Semester {notesSemester} Study Materials</p>

              {(notesData[notesSemester]?.[notesSubject] || []).map((file, index) => {
                const filePath =
                  "/notes/sem%20" +
                  notesSemester +
                  "/" +
                  encodeURIComponent(file);

                return (
                  <div className="topic-row" key={file}>
                    <span>📄 Unit {index + 1}</span>
                    {file.toLowerCase().endsWith(".docx") ? (
  <button
    className="topic-open"
    onClick={() => openDocxPreview(filePath)}
  >
    👁 View
  </button>
) : (
  <a
    href={filePath}
    target="_blank"
    rel="noopener noreferrer"
    className="topic-open"
  >
    👁 View
  </a>
)}
                    <a
  href={filePath}
  download={file}
  className="topic-open"
>
  ⬇ Download
</a>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="unit-card">
              <p>Select a semester and subject to view your notes.</p>
            </div>
          )}
                    {docxLoading && (
            <div className="unit-card">
              <p>Loading Word document...</p>
            </div>
          )}

          {docxPreview && (
            <div className="unit-card">
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px"
              }}>
                <h2>📄 Word Document Preview</h2>

                <button
                  className="topic-open"
                  onClick={() => setDocxPreview("")}
                >
                  ✖ Close
                </button>
              </div>

              <div
                style={{
                  background: "#fffdf8",
                  padding: "25px",
                  borderRadius: "12px",
                  lineHeight: "1.8",
                  color: "#333",
                  overflowX: "auto"
                }}
                dangerouslySetInnerHTML={{
                  __html: docxPreview
                }}
              />
            </div>
          )}
        </main>
      )}

      {/* IMPORTANT QUESTIONS */}
      {page === "importantQuestions" && user && (
        <main className="study-dashboard">
          <button className="topic-open" onClick={() => setPage("dashboard")}>
            ← Back to Dashboard
          </button>

          <div className="dashboard-heading">
            <span className="tag">EXAM PREPARATION</span>
            <h1>⭐ Important Questions</h1>
            <p>Download the important questions document for your subject.</p>
          </div>

          <div className="study-selectors">
            <div>
              <label>Select Semester</label>
              <select value={documentSemester} onChange={(e) => {
                setDocumentSemester(e.target.value);
                setDocumentSubject("");
              }}>
                {Object.keys(importantDocuments).map((semester) => (
                  <option key={semester} value={semester}>
                    Semester {semester}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Select Subject</label>
              <select value={documentSubject} onChange={(e) => setDocumentSubject(e.target.value)}>
                <option value="">Choose Subject</option>
                {documentSubjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="unit-card">
            <h2>Important Questions Document</h2>

            {selectedDocument ? (
              <>
                <p>{documentSubject} — Semester {documentSemester}</p>
                <p>Complete important questions document covering the subject's four units.</p>
                <a href={documentPath} download={selectedDocument} className="topic-open">
                  📥 Download Important Questions
                </a>
              </>
            ) : (
              <p>Select a semester and subject to download the document.</p>
            )}
          </div>
        </main>
      )}

      {/* IMPORTANT DIAGRAMS */}
      {page === "importantDiagrams" && user && (
        <main className="study-dashboard">
          <button className="topic-open" onClick={() => setPage("dashboard")}>
            ← Back to Dashboard
          </button>

          <div className="dashboard-heading">
            <span className="tag">VISUAL EXAM PREPARATION</span>
            <h1>📊 Important Diagrams</h1>
            <p>
              Use this syllabus-based checklist to plan your diagram,
              flowchart and concept-map revision.
            </p>
          </div>

          <div className="study-selectors">
            <div>
              <label>Select Semester</label>
              <select value={diagramSemester} onChange={(e) => {
                setDiagramSemester(e.target.value);
                setDiagramSubject("");
              }}>
                {semesters.map((semester) => (
                  <option key={semester} value={semester}>
                    Semester {semester}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Select Subject</label>
              <select value={diagramSubject} onChange={(e) => setDiagramSubject(e.target.value)}>
                <option value="">Choose Subject</option>
                {diagramSubjects.map((subject) => (
                  <option key={subject.code} value={subject.name}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {currentDiagramSubject && (
            <>
              <div className="unit-card diagram-info">
                <h2>{diagramSubject}</h2>
                <p>
                  Prepare suitable diagrams, flowcharts and concept maps
                  for the following syllabus topics.
                </p>
                <p>
                  This is a revision checklist, not a guaranteed list
                  of examination questions.
                </p>
              </div>

              <div className="unit-card">
                <h3>Diagram Revision Checklist</h3>
                <div className="diagram-progress">
                  <strong>
                    {diagramItems.filter((item) => completedDiagrams[item.key]).length}
                    {" "}of {diagramItems.length} topics completed
                  </strong>
                </div>

                {diagramItems.map((item) => (
                  <div className="topic-row" key={item.key}>
                    <input
                      type="checkbox"
                      checked={!!completedDiagrams[item.key]}
                      onChange={() => toggleDiagram(item.key)}
                    />
                    <span>{item.name}<small> — {item.unit}</small></span>
                    <small>Visual revision</small>
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      )}

      {/* LOGIN AND SIGNUP */}
      {(page === "login" || page === "signup") && (
        <section className="auth-section">
          <form className="auth-card" onSubmit={handleSubmit}>
            <h1>{page === "signup" ? "Create Account" : "Welcome Back!"}</h1>

            <p>
              {page === "signup"
                ? "Start your smarter learning journey."
                : "Login to continue your learning journey."}
            </p>

            {page === "signup" && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="6"
              required
            />

            <button type="submit" className="auth-submit">
              {page === "signup" ? "Create Account" : "Login"}
            </button>

            {message && <div className="auth-message">{message}</div>}

            <p className="switch-auth">
              {page === "signup"
                ? "Already have an account?"
                : "Don't have an account?"}

              <button type="button" onClick={() => {
                setPage(page === "signup" ? "login" : "signup");
                setMessage("");
              }}>
                {page === "signup" ? "Login" : "Sign Up"}
              </button>
            </p>

            <button type="button" className="back-home" onClick={() => {
              setPage("home");
              setMessage("");
            }}>
              Back to Home
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

export default App;