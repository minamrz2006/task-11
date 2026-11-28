import CourseCard from "./components/CourseCard";
import "./App.css";

function App() {
  return (
    <div className="page">
      <nav className="navbar">
        <div className="logo">
          <span>🎓</span>
          <strong>LearnHub</strong>
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#" className="active">
            Courses
          </a>
          <a href="#">About</a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <h2>Find your next skill</h2>
          <p>Explore beginner-friendly courses built for real understanding.</p>
        </div>

        <div className="hero-image">
          <img src="/images/hero.png"></img>
        </div>
      </section>

      <div className="course-container">
        <CourseCard
          title="JavaScript Fundamentals"
          email="jamie@learnhub.dev"
          image="/images/javascript.png"
        />

        <CourseCard
          title="React Essentials"
          email="sara@learnhub.dev"
          image="/images/react.png"
        />

        <CourseCard
          title="Data Visualization Basics"
          email="alex@learnhub.dev"
          image="/images/data.png"
        />

        <CourseCard
          title="UX Design Fundamentals"
          email="maya@learnhub.dev"
          image="/images/ux.png"
        />
      </div>
      <footer className="course-footer">
        <span></span>
        <p>CourseTile x4 (one component, different props)</p>
        <span></span>
      </footer>
    </div>
  );
}

export default App;
