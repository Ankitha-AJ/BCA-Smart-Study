import { useState } from "react";
import "./App.css";
import syllabus from "./data/syllabus";

function App() {
  const [page, setPage] = useState("home");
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

  const [completedTopics, setCompletedTopics] = useState(() =>
    JSON.parse(localStorage.getItem("completedTopics") || "{}")
  );

  const API = "http://localhost:5001/api/auth";

  const semesters = Object.keys(syllabus);
  const subjects = syllabus[selectedSemester] || [];
  const currentSubject = subjects[selectedSubject];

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
    localStorage.setItem("completedTopics", JSON.stringify(updated));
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

      const response = await fetch(`${API}/${endpoint}`, {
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
    setPage("home");
  };

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>
          BCA<span>SMART</span>
        </h2>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>

          {user && (
            <button onClick={() => setPage("dashboard")}>
              Dashboard
            </button>
          )}
        </div>

        <div>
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
                Get Started
              </button>
            </>
          )}
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tag">
              YOUR PERSONAL LEARNING COMPANION
            </span>

            <h1>
              Study Smarter.
              <br />
              <span>Achieve More.</span>
            </h1>

            <p>
              Your complete BCA learning platform. Explore subjects,
              understand concepts, prepare for examinations and
              track your learning progress — all in one place.
            </p>

            <button
              className="main-btn"
              onClick={() => setPage(user ? "dashboard" : "signup")}
            >
              {user ? "Continue Learning →" : "Start Learning →"}
            </button>

            <div className="stats">
              <div>
                <h3>6</h3>
                <p>Semesters</p>
              </div>

              <div>
                <h3>24+</h3>
                <p>Subjects</p>
              </div>

              <div>
                <h3>100+</h3>
                <p>Topics</p>
              </div>
            </div>
          </div>

          <div className="dashboard-card">
            <h3>Welcome, {user ? user.name : "Student"}!</h3>
            <p>Your learning journey starts here.</p>

            <div className="progress">
              <div className="progress-title">
                <span>Learning Progress</span>
                <strong>{progress}%</strong>
              </div>

              <div className="bar">
                <div style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            <div className="small-cards">
              <div>
                📚
                <h4>Subjects</h4>
                <p>Explore courses</p>
              </div>

              <div>
                🎯
                <h4>Progress</h4>
                <p>Track learning</p>
              </div>
            </div>
          </div>
        </section>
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
              <div style={{ width: `${progress}%` }}></div>
            </div>

            <p>
              {completedCount} of {totalTopics} topics completed
            </p>
          </div>

          {/* SEMESTER AND SUBJECT SELECTION */}
          <div className="study-selectors">
            <div>
              <label>Select Semester</label>

              <select
                value={selectedSemester}
                onChange={(e) => {
                  setSelectedSemester(e.target.value);
                  setSelectedSubject(0);
                  setSelectedTopic(null);
                }}
              >
                {semesters.map((semester) => (
                  <option key={semester} value={semester}>
                    Semester {semester}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Select Subject</label>

              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(Number(e.target.value));
                  setSelectedTopic(null);
                }}
              >
                {subjects.map((subject, index) => (
                  <option key={subject.code} value={index}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* SUBJECT CONTENT */}
          {currentSubject && (
            <section className="subject-content">
              <div className="subject-heading">
                <span>{currentSubject.code}</span>
                <h2>{currentSubject.name}</h2>
                <p>
                  Study unit by unit and mark topics as completed.
                </p>
              </div>

              {/* UNITS AND TOPICS */}
              {currentSubject.units.map((unit, unitIndex) => (
                <div className="unit-card" key={unitIndex}>
                  <h3>
                    Unit {unitIndex + 1}: {unit.title}
                  </h3>

                  {unit.topics.map((topic, topicIndex) => {
                    const topicKey = `${selectedSemester}-${currentSubject.code}-${unitIndex}-${topicIndex}`;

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
 onClick={() => {
  setSelectedTopic({
    name: topic,
    unit: unit.title,
  });
}}
>
  Study →
</button>
                      </div>
                    );
                  })}
                </div>
              ))}

              {/* STUDY MATERIAL */}
              {selectedTopic && (
                <div className="study-material">
                  <button onClick={() => setSelectedTopic(null)}>
                    ← Back to Topics
                  </button>

                  <h2>{selectedTopic.name}</h2>

                  <p>
                    {currentSubject.name} | {selectedTopic.unit}
                  </p>

                  <h3>Study Material</h3>

                  <p>
                    <a
  href="/notes/BCA_Semester_1_Discrete_Structure_Unit_3_Matrices_Notes.docx"
  download
  className="topic-open"
>
  Download Unit III Notes
</a>
                  </p>
                </div>
              )}
            </section>
          )}
        </main>
      )}

      {/* LOGIN AND SIGNUP */}
      {(page === "login" || page === "signup") && (
        <section className="auth-section">
          <form className="auth-card" onSubmit={handleSubmit}>
            <h1>
              {page === "signup" ? "Create Account" : "Welcome Back!"}
            </h1>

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

            {message && (
              <div className="auth-message">{message}</div>
            )}

            <p className="switch-auth">
              {page === "signup"
                ? "Already have an account?"
                : "Don't have an account?"}

              <button
                type="button"
                onClick={() => {
                  setPage(page === "signup" ? "login" : "signup");
                  setMessage("");
                }}
              >
                {page === "signup" ? "Login" : "Sign Up"}
              </button>
            </p>

            <button
              type="button"
              className="back-home"
              onClick={() => {
                setPage("home");
                setMessage("");
              }}
            >
              ← Back to Home
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

export default App;