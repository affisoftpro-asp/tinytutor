TinyTutor - Kids Learning Website (frontend)

Kaise chalayein: zip Extract karo, phir index.html par double-click (Chrome/Edge). Internet chahiye (fonts).

NAYA: learn.html = Class 1-12 Learning
  curriculum.js   <- saara class-wise content yaha hai. Naya chapter jodne ke liye ek A(...) line copy karke badlo.
  learn.js        <- page ka engine (filters, chapter view, MCQ, print-to-PDF)
  Chapter me: explanation, diagram, examples, notes, practice, MCQ, FAQ, "Download notes (PDF)".
  GK ke Trending & New ke liye curriculum.js me NEWS array bharo.
  Maps: images/maps/world.png rakho.

Baaki pages: index, hindi, matra, english, maths, science, evs, gk, rhymes, drawing, games, videos, quiz, about, contact, privacy.
Folders: images/<page>/ (1.png...), audio/<page>/ (1.mp3...), videos/ (1.mp4... ya YouTube ID in videos.js)
Backend baad me: signup/login/contact forms me "BACKEND TODO" comments dekho.
privacy.html sirf draft hai, launch se pehle legal check karwao.

SYLLABUS: syllabus.js me aapke CBSE document ke saare topics (class x subject) hain. learn.html me class chuno -> "Full syllabus" me har topic par check (lesson ready) ya ghadi (abhi likhna baaki) dikhta hai. Naya lesson jodne par wo apne aap check ho jata hai.

CLASSES PAGE: classes.html = Class 1-12 ke cards (menu me "Class 1-12" isi par jata hai). Card par click -> learn.html?class=N#syllabus.

TOPIC PAGES: topics.js me Class 1 English ke 14 lessons 10-hisson wale format me hain (introduction, objectives, detailed explanation, examples, diagrams, notes, practice, 10 MCQ, FAQ, printable notes). Naya lesson jodne ke liye topics.js me ek block copy karke badlo.

CLASS 1: Class 1 ke saare 71 topics (English, Hindi, Maths, EVS, Computer, GK, Other Activities) 10-hisson wale format me topics.js me hain.

CLASS 2: Class 2 ke saare 83 topics (English 19, Hindi 15, Maths 16, EVS 16, Computer 9, GK/Art/PE 8) 10-hisson wale format me topics.js me hain.
