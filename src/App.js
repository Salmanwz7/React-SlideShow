// // imports 
// import { useState, useEffect, useCallback } from "react";
// import "./App.css";

// import Header from "./components/Header/Header";
// import LoadSection from "./components/LoadSection/LoadSection";
// import SlideViewer from "./components/SlideViewer/SlideViewer";
// import ConfigPanel from "./components/ConfigPanel/ConfigPanel";
// import CommandBar from "./components/CommandBar/CommandBar";

// //7 const state slideshow - UI
// export default function App() {

//   const [photos, setPhotos] = useState([])
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [mode, setMode] = useState("manual")
//   const [theme, setTheme] = useState("A")

//   const [darkMode, setDarkMode] = useState(false)
//   const [showConfig, setShowConfig] = useState(false)
//   const [showCommand, setShowCommand] = useState(false)

//   // goNext and goPrev , useCallback

//   const goNext = useCallback(() => {
//     setCurrentIndex((i) => (i + 1 ) % photos.length )

//   }, [photos.length])

//   const goPrev = useCallback(() => {
//     setCurrentIndex((i) => (i === 0 ? photos.length - 1 : i - 1))

//   }, [photos.length])

//   // 3 useEffects, Dark mode - Auto (have const timer) - Keyboard (function handlekeys)

//   useEffect(() => {
//     document.body.classList.toggle("dark" , darkMode)
//   }, [darkMode])

//   useEffect(() => {   
//     if (photos.length === 0 || mode === "manual") return;

//     const timer = setInterval(() => {
//       setCurrentIndex((i) => {
//       if (mode === "auto") return (i + 1) % photos.length 
//       if (mode === "random") return Math.floor(Math.random() * photos.length);
//       return i;
//       })


//     } , 2000)

//     return () => clearInterval(timer)

//   }, [mode, photos.length])

//   useEffect(() => {
//     function handlekeys (e) {
//       if (!photos.length) return; 

//       if(e.key === "ArrowRight") goNext();
//       if (e.key === "ArrowLeft") goPrev();

//       if ((e.ctrlKey && e.key === "k") || e.key === "/") {
//         e.preventDefault()
//         setShowCommand(true)
//       }
//     }

//     window.addEventListener("keydown" , handlekeys)
//     return () => window.removeEventListener("keydown" , handlekeys)

//   } , [photos.length , goNext , goPrev])



// //Render {`app ${darkMode ? "dark" : ""} ` }
//     return (
//       <div className = {`app ${darkMode ? "dark" : ""}`}>

//         <Header
//         darkMode = {darkMode}
//         setDarkMode = {setDarkMode}
//         onOpenConfig = {() => setShowConfig(true)}
//         onOpenCommand = {() => setShowCommand(true)}
//         />

//         <LoadSection
//         photos = {photos}
//         setPhotos = {setPhotos}
//         />

//         <SlideViewer
//         photos = {photos}
//         currentIndex = {currentIndex}
//         theme= {theme}
//         onNext= {goNext}
//         onPrev = {goPrev}/>
//       </div>
//     )

//   }








































import { useEffect, useState, useCallback } from "react";
import "./App.css";

import Header from "./components/Header/Header";
import LoadSection from "./components/LoadSection/LoadSection";
import SlideViewer from "./components/SlideViewer/SlideViewer";
import ConfigPanel from "./components/ConfigPanel/ConfigPanel";
import CommandBar from "./components/CommandBar/CommandBar";

export default function App() {
  /* ===============================
     STATE — SLIDESHOW
  =============================== */
  const [photos, setPhotos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState("manual");
  const [theme, setTheme] = useState("A");

  /* ===============================
     STATE — UI
  =============================== */
  const [darkMode, setDarkMode] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [showCommand, setShowCommand] = useState(false);

  /* ===============================
     NAVIGATION HANDLERS
  =============================== */
  const goNext = useCallback(() => {
  setCurrentIndex((i) => (i + 1) % photos.length);
}, [photos.length]);

const goPrev = useCallback(() => {
  setCurrentIndex((i) => (i === 0 ? photos.length - 1 : i - 1));
}, [photos.length]);

  /* ===============================
     EFFECT — DARK MODE
  =============================== */
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  /* ===============================
     EFFECT — AUTO / RANDOM PLAY
  =============================== */
  useEffect(() => {
    if (mode === "manual" || photos.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((i) => {
        if (mode === "auto") return (i + 1) % photos.length;
        if (mode === "random") return Math.floor(Math.random() * photos.length);
        return i;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [mode, photos.length]);

  /* ===============================
     EFFECT — KEYBOARD NAVIGATION
  =============================== */
  useEffect(() => {
  function handleKeys(e) {
    if (!photos.length) return;

    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();

    if ((e.ctrlKey && e.key === "k") || e.key === "/") {
      e.preventDefault();
      setShowCommand(true);
    }
  }

  window.addEventListener("keydown", handleKeys);
  return () => window.removeEventListener("keydown", handleKeys);
}, [photos.length, goNext, goPrev]);

  /* ===============================
     RENDER
  =============================== */
  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenConfig={() => setShowConfig(true)}
        onOpenCommand={() => setShowCommand(true)}
      />

      <LoadSection 
      photos={photos} 
      setPhotos={setPhotos} 
      />

      <SlideViewer
        photos={photos}
        currentIndex={currentIndex}
        theme={theme}
        onNext={goNext}
        onPrev={goPrev}
      />

      {showConfig && (
        <ConfigPanel
          photos={photos}
          setPhotos={setPhotos}
          mode={mode}
          setMode={setMode}
          theme={theme}
          setTheme={setTheme}
          onClose={() => setShowConfig(false)}
        />
      )}

      {showCommand && (
        <CommandBar
          setTheme={setTheme}
          setMode={setMode}
          onClose={() => setShowCommand(false)}
        />
      )}
    </div>
  );
}