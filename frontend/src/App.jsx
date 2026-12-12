import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ReportForm from './components/ReportForm';
import StudentDashboard from './pages/student/StudentDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import { Routes, Route } from 'react-router-dom';

import './App.css';

function App() {
  return (
    <Routes>

     
      <Route
        path="/"
        element={
          <>
            <Navbar />

            <main>
              <Hero />

       <section className="intro-section" id="categories">
         <span className="eyebrow">
         <span className="green-dot"></span>
               WHAT NEEDS FIXING?
                </span>

                
                <h2>A campus is made of people who care.</h2>
                <p>
                  Help us make Injibara University a better place
                  by reporting infrastructure problems.
                
                </p>

                <div className="category-grid">
                  <article className="category-card">
                    <span>E</span>
                    <h3>Electricity</h3>
                    <p>Report lighting and electrical problems.</p>
                  </article>

                  <article className="category-card">
                    <span>W</span>
               <h3>Water Supply</h3>
                    <p>Report water leaks and supply problems.</p>
             </article>

           <article className="category-card">
              <span>C</span>
                <h3>Classrooms</h3>
                    <p>Report damaged desks, doors and facilities.</p>
                  </article>

                  <article className="category-card">
                    <span>D</span>
                    <h3>Dormitories</h3>
       <p>Help improve student accommodation.</p>
                  </article>
                </div>
           </section>

            <section className="how-section" id="how-it-works">
                <span className="eyebrow">SIMPLE AND TRANSPARENT</span>
                <h2>How UniFix works</h2>

                <div className="steps-grid">
                  <article>
                    <span>01</span>
                    <h3>Report an issue</h3>
                    <p>Tell us what is broken and where it is.</p>
                  </article>

                  <article>
                    <span>02</span>
                    <h3>We review it</h3>
                    <p>The responsible team reviews your report.</p>
                  </article>

               <article>
                    <span>03</span>
                    <h3>Track progress</h3>
                    <p>Follow the issue until it is resolved.</p>
                  </article>
                </div>
              </section>

       <section className="about-section" id="about">
                <span className="eyebrow">ABOUT UNIFIX</span>
                <h2>A better campus starts with being heard.</h2>
                <p>
             UniFix helps the Injibara University community
              report infrastructure issues and bring them to
                the attention of the people who can help.
                </p>
      </section>
              <ReportForm />
            </main>

   <footer className="site-footer" id="contact">
       <strong>UniFix</strong>
       <p>Injibara University · Report · Improve · Belong</p>
      <p>&copy; 2026 UniFix. All rights reserved.</p>
  </footer>
          </>
        }
      />

      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />

<Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>

    </Routes>
  );
}

export default App;
