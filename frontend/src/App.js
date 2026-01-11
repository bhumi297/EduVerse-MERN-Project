import React, { useState } from 'react';

function App() {
  // State management
  const [page, setPage] = useState('home'); // 'home', 'login', 'video'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Zyada courses add kar diye hain yahan
  const allCourses = [
    { id: 1, title: "Full Stack MERN", rating: 4.8, reviews: ["Best course!", "Very deep explanation"], category: "Web Dev" },
    { id: 2, title: "React Native Mobile", rating: 4.5, reviews: ["Perfect for Android/iOS"], category: "Mobile" },
    { id: 3, title: "Node.js Advanced", rating: 4.7, reviews: ["Backend logic is great"], category: "Backend" },
    { id: 4, title: "UI/UX Mastery", rating: 4.2, reviews: ["Design sense improved"], category: "Design" },
    { id: 5, title: "Python for Data Science", rating: 4.9, reviews: ["Maths covered well"], category: "Data Science" },
    { id: 6, title: "Java Spring Boot", rating: 4.6, reviews: ["Enterprise level teaching"], category: "Backend" }
  ];

  // Search Logic
  const filteredCourses = allCourses.filter(course => 
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      {/* Header / Navbar */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <h1 style={{ cursor: 'pointer' }} onClick={() => setPage('home')}>EduVerse</h1>
        <div>
          <button onClick={() => setPage('home')} style={btnStyle}>Home</button>
          <button onClick={() => setPage('login')} style={btnStyle}>Login</button>
        </div>
      </header>

      <main style={{ marginTop: '20px' }}>
        
        {/* --- HOME PAGE WITH SEARCH --- */}
        {page === 'home' && (
          <div>
            <div style={{ marginBottom: '20px' }}>
              <input 
                type="text" 
                placeholder="🔍 Search for courses (e.g. MERN, Python)..." 
                style={{ width: '100%', padding: '12px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ddd' }}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <h2>Explore Courses</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
              {filteredCourses.length > 0 ? filteredCourses.map(course => (
                <div key={course.id} style={cardStyle}>
                  <h3>{course.title}</h3>
                  <p>Category: <b>{course.category}</b></p>
                  <p>Rating: ⭐ {course.rating}</p>
                  <button 
                    onClick={() => { setSelectedCourse(course); setPage('video'); }}
                    style={{ background: '#007bff', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
                  >
                    View Details
                  </button>
                </div>
              )) : <p>No courses found matching "{searchTerm}"</p>}
            </div>
          </div>
        )}

        {/* --- LOGIN PAGE --- */}
        {page === 'login' && (
          <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center', padding: '40px', border: '1px solid #ddd', borderRadius: '10px' }}>
            <h2>Welcome Back</h2>
            <input type="email" placeholder="Email Address" style={inputStyle} />
            <input type="password" placeholder="Password" style={inputStyle} />
            <button 
              onClick={() => { alert("Login Successful!"); setPage('home'); }} 
              style={{ ...btnStyle, background: '#28a745', color: 'white', width: '100%', marginTop: '10px' }}
            >
              Login
            </button>
            <p onClick={() => setPage('home')} style={{ color: '#007bff', cursor: 'pointer', marginTop: '15px' }}>← Back to Home</p>
          </div>
        )}

        {/* --- VIDEO & REVIEWS PAGE --- */}
        {page === 'video' && selectedCourse && (
          <div>
            <button onClick={() => setPage('home')} style={{ marginBottom: '20px', cursor: 'pointer', border: 'none', background: 'none', color: '#007bff', fontSize: '16px' }}>
              ← Back to All Courses
            </button>
            
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div style={{ flex: '2', minWidth: '300px' }}>
                <div style={{ width: '100%', height: '400px', background: '#000', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
                  <h2 style={{ textAlign: 'center' }}>▶️ Playing: {selectedCourse.title}</h2>
                </div>
                <h2>{selectedCourse.title}</h2>
                <p>Learn the best industry practices for {selectedCourse.category}.</p>
              </div>

              <div style={{ flex: '1', minWidth: '250px', background: '#f9f9f9', padding: '20px', borderRadius: '12px' }}>
                <h3>Student Reviews</h3>
                {selectedCourse.reviews.map((rev, index) => (
                  <div key={index} style={{ borderBottom: '1px solid #ddd', padding: '10px 0' }}>
                    <p style={{ fontStyle: 'italic' }}>"{rev}"</p>
                    <small>Verified Student ✅</small>
                  </div>
                ))}
                <div style={{ marginTop: '20px' }}>
                  <input type="text" placeholder="Write a review..." style={inputStyle} />
                  <button style={{ ...btnStyle, fontSize: '12px' }}>Post Review</button>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

// Simple CSS-in-JS Styles
const btnStyle = { padding: '8px 16px', margin: '0 5px', borderRadius: '5px', border: '1px solid #007bff', background: 'white', color: '#007bff', cursor: 'pointer' };
const cardStyle = { border: '1px solid #ddd', padding: '15px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
const inputStyle = { width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' };

export default App;