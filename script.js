document.addEventListener("DOMContentLoaded", function() {
    // Mobile Menu
    function toggleMenu() {
      document.getElementById("navLinks").classList.toggle("active");
    }

    window.toggleMenu = toggleMenu;

    // English Voice Only
    function speakEnglish(text) {
      if ('speechSynthesis' in window) {
        const msg = new SpeechSynthesisUtterance(text);
        msg.lang = 'en-US';
        window.speechSynthesis.speak(msg);
      } else {
        alert("Speech Synthesis not supported in your browser.");
      }
    }
    window.speakEnglish = speakEnglish;

    // Zoom
    function zoomIn() {
      const currentZoom = parseFloat(document.body.style.zoom) || 1;
      document.body.style.zoom = currentZoom + 0.1;
    }
    function zoomOut() {
      const currentZoom = parseFloat(document.body.style.zoom) || 1;
      document.body.style.zoom = currentZoom - 0.1;
    }
    window.zoomIn = zoomIn;
    window.zoomOut = zoomOut;

    

    // Language Toggle
    let language = "en";
    function changeLanguage() {
      language = (language === "en") ? "ar" : "en";

      document.querySelectorAll("[data-en]").forEach(el => {
        el.textContent = el.getAttribute("data-" + language);
      });

      document.querySelectorAll(".lang, .booking-btn").forEach(el => {
        if (el.tagName === "A") {
          el.innerText = (language === "ar") ? el.dataset.ar : el.dataset.en;
        } else {
          el.innerText = (language === "ar") ? el.dataset.ar : el.dataset.en;
        }
      });
    }
    window.changeLanguage = changeLanguage;
});
const playBtn = document.getElementById("playBtn");

playBtn.addEventListener("click", () => {
  // ناخد كل العناصر الظاهرة اللي فيها نصوص
  const textElements = document.querySelectorAll("h1, h2, h3, p, span, li, label, button, option");
  let textToRead = "";

  textElements.forEach(el => {
    if (el.offsetParent !== null) { // العنصر ظاهر
      textToRead += el.innerText.trim() + ". ";
    }
  });

  if (!textToRead) return alert("لا يوجد نصوص للقراءة!");

  const utterance = new SpeechSynthesisUtterance(textToRead);
  utterance.lang = "en-US"; // الإنجليزية فقط

  const voices = speechSynthesis.getVoices();
  const englishVoice = voices.find(voice => voice.lang.startsWith("en"));
  if (englishVoice) utterance.voice = englishVoice;

  speechSynthesis.speak(utterance);
});