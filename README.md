# 🌙🌞 Night & Day Train – Animated CSS Landscape

A relaxing **lo-fi inspired** landscape built entirely with **HTML / CSS / JS**.  
Watch a stylized train cross a moonlit mountain scene, then click a button to smoothly transition into a **sunny daytime** view with a warm color palette.

---

### ✨ Features
- **Pure HTML / CSS animation** of a moving train, drifting clouds, and shimmering stars.  
- **Theme toggle button** to switch between **Night Mode** (deep blue lo-fi palette) and **Day Mode** (bright mountain sunrise).  
- **Smooth interpolation**: moon morphs into a glowing sun, mountains shift to natural daytime tones, and stars fade away using CSS transitions.  
- **Parallax-style movement** with multiple layers (mountains, train, clouds) for depth.  
- Fully **responsive & scalable** – the entire scene can be centered and scaled down with a single CSS rule.  
- **No external libraries** required.

---

### ⚡ How to Use
1. **Clone or download** this repository.  
2. Open `index.html` in any modern browser.  
3. Click **Toggle Day/Night** to watch the full animated transition from moonlit night to sunny day.  

> 💡 To resize the whole artwork, edit the `.container` rule in `style.css` and adjust:
> ```css
> transform: scale(0.6);
> transform-origin: center center;
> ```

---

### 💻 Technologies Used
- **HTML5** – Semantic structure of the layered landscape and train.  
- **CSS3** – Keyframe animations for the train, clouds, and stars; CSS variables and transitions for the day/night palette.  
- **Vanilla JavaScript (ES6)** – Simple theme toggle logic that adds/removes `.night` and `.day` classes.

---

### 🎨 Customization
- **Colors & Palette**: Edit the `.night` and `.day` class blocks in `style.css` to tweak moon/sun color, mountain shades, or train hues.  
- **Animation Speed**: Adjust keyframes like `@keyframes move` (for the train) or `cloudmove` (for clouds).  
- **Scale & Layout**: Change the `.container` width/height or the `transform: scale()` value for different screen sizes.

---

### 🌐 Demo
Open `index.html` directly in your browser or host the project (e.g. on **GitHub Pages**, **Netlify**, or **Vercel**) to see the full day–night animation.

---

Made with 🚂✨ by **M|DEV**
