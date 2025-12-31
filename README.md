# Gradient Wheel 🎨

An interactive, high-performance gradient generator built with React and Chroma-js. Create stunning linear gradients using an intuitive wheel interface, featuring real-time shifting, brightening controls, and high-quality image exports.

## ✨ Features

- **Interactive Color Wheel**: Fine-tune your colors using a responsive pointer interface.
- **Dynamic Gradient Shifting**: Adjust the "shift" between inner and outer colors using the mouse wheel or keyboard.
- **Smart Brightening**: Use the ratio slider to control the luminosity of the inner color for perfect contrast.
- **One-Click Export**: Save your creations as 1920x1080 HD PNG images instantly.
- **Copy to Clipboard**: Grab the CSS `linear-gradient` code with a single click.
- **Aesthetic UI**: Minimalist controls with "discrete mode" for distraction-free creation.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Colors**: [Chroma-js](https://gka.github.io/chroma.js/) for complex color manipulations and HSL transitions.
- **Styling**: [SASS](https://sass-lang.com/) (SCSS) for modular, maintainable styles.
- **Animation**: [React Transition Group](http://reactcommunity.org/react-transition-group/) for smooth UI transitions.

## 🚀 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🎮 How to Use

- **Rotate**: Click and drag around the center to change the base hue.
- **Shift**: Use the **Mouse Wheel** or **Up/Down Arrow Keys** to shift the color spectrum.
- **Ratio**: Drag the horizontal slider to adjust the brightness ratio.
- **Play**: Hit the play button to start a slow, automatic shifting animation.
- **Export**: Click the download icon to save your gradient as a background image.

---
Inspired by generative art and fluid UI design.
