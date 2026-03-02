# Velocity: Futuristic 3D Bike Launch Experience

![Velocity Cover Image](./public/assets/bikes/bike_duke_125cc_1772480233379.png)
_(A high-impact cinematic launch website blending raw 3D elements with React.)_

## 🚀 Overview

Velocity is a premium, high-fidelity React application designed to simulate a futuristic motorcycle brand launch. It leverages raw **Three.js** for an interactive 3D hero aesthetic, **React Router** for seamless multi-page navigation, and hand-crafted **Vanilla CSS** instead of utility libraries to maintain absolute control over glassmorphism, responsive grids, and neon styling.

The application boasts a dark, deep-space aesthetic accented by electric blue and neon red glows. It supports dynamic themes, automatically injecting distinct vintage styles for classic bikes (like the 350cc category) and aggressive red themes for supersports (1000cc).

## ✨ Key Features

- **Cinematic 3D Hero**: A raw Three.js implementation rendering a rotating metallic object acting as a centerpiece, complete with dramatic spotlights and mouse-parallax interactivity.
- **Dynamic Routing**: Built on `react-router-dom`, featuring dynamic segments (`/explore/:category`) that radically alter the page theme based on the class of bike.
- **Intersection Animations**: Custom hooks utilizing `IntersectionObserver` to trigger clean, high-performance "count up" animations on the performance stats only when scrolled into view.
- **Hyper-Realistic Showcase**: Beautiful responsive cascading CSS grids designed directly around high-fidelity, 8k cinematic AI-generated imagery showcasing bikes inspired by legendary models spanning from the KTM Duke 125 to the Ducati Panigale V4.
- **Zero UI Libraries**: Every glow, gradient, border, and glassmorphic card was built natively in CSS.

## 🛠️ Stack

- **React 18** + **TypeScript**
- **Vite** (Next Generation Frontend Tooling)
- **Three.js** (WebGL 3D Engine)
- **React Router DOM v6**
- **Lucide React** (Consistent SVG Iconography)
- **Vanilla CSS** (CSS Variables, Grid, Flexbox, Keyframe Animations)

## 🏍️ Market Localization

Velocity is tailored with data and imagery reflecting iconic motorcycles found in the high-performance Indian market, complete with INR pricing logic for models heavily inspired by the Royal Enfield Classic 350, Yamaha R15 series, Bajaj Pulsar NS200, and more.

## ⚙️ Installation & Running Locally

1. **Clone the repository:**

   ```bash
   git clone <your-repository-url>
   cd 3d-bike
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173/` (or another assigned port if 5173 is in use).

## 📁 Source Architecture

- `/components` - Modular reusable UI blocks (`Hero.tsx`, `Scene3D.tsx`, `TechnologySection.tsx`).
- `/pages` - Top level routing views (`HomePage.tsx`, `ExplorePage.tsx`, `CategoryPage.tsx`).
- `/routes` - React Router configuration holding exactly how paths map to pages (`AppRouter.tsx`).
- `/styles` - Global CSS files, custom transitions, layouts, and page-specific themes.
