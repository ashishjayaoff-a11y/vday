# 🥰 Valentine's Day Website 🥰

A cute and interactive website to ask someone to be your Valentine! Built with React, TypeScript, and Vite.

## 💖 Features

- **Cute & Playful UI**: A beautiful gradient background with smooth animations
- **Interactive Buttons**: A "Yes" button that triggers a celebration, and a "No" button that runs away from the cursor
- **Floating Hearts**: Animated hearts floating across the screen
- **Celebration Mode**: Special celebration screen with heart animations when user clicks "Yes"
- **Responsive Design**: Works great on desktop and mobile devices
- **Smooth Animations**: Button hover effects, bouncing emojis, and floating heart animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone or navigate to the project directory:
```bash
cd Vtie
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🎁 How It Works

1. **Landing Screen**: Shows a cute question "Will you be my Valentine?" with two buttons
2. **Yes Button**: Triggers a celebration page with floating hearts and congratulations message
3. **No Button**: Playfully moves away from the cursor when hovered over
4. **Floating Hearts**: Background hearts that continuously float upward as decoration

## 📁 Project Structure

```
src/
├── App.tsx          # Main React component with button logic
├── App.css          # Styling and animations
├── main.tsx         # Entry point
├── index.css        # Global styles
└── vite-env.d.ts    # TypeScript definitions
```

## 💕 Customization

### Change the Colors
Edit the CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #ff6b9d;
}
```

### Change the Messages
Edit the text in `src/App.tsx`:
- Change `"Will you be my Valentine?"` to your custom question
- Modify the celebration message and subtext

### Add Images or Videos
Add your images to the `src/` folder and import them in `App.tsx`

## 🌐 Deployment

You can deploy this project to various platforms:

- **Netlify**: Connect your GitHub repository and deploy automatically
- **Vercel**: Similar to Netlify, very easy setup
- **GitHub Pages**: Build and push to gh-pages branch

## 💌 Technologies Used

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Fast build tool and dev server
- **CSS3**: Animations and styling

## 📝 License

This project is open source and available for anyone to use!

## 💘 Made with Love

Feel free to customize this and send it to your special someone! Good luck asking them out! 💕
