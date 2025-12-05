# Math Racing Game 🏎️

An educational web application that teaches children mathematical concepts (addition, subtraction, multiplication) through an engaging vehicle building and racing game.

## Features

- **Three Math Topics**: Addition, Subtraction, and Multiplication
- **Interactive Learning**: Answer 10 math problems correctly to build a vehicle
- **Vehicle Customization**: Customize color, type, spoiler, speed, and stickers
- **Garage System**: Store all your built vehicles with localStorage persistence
- **Racing**: Race your vehicles against each other based on their speed attributes
- **Beautiful Design**: Modern, vibrant UI with smooth animations and glassmorphism effects

## Game Flow

1. **Select Topic** → Choose Addition, Subtraction, or Multiplication
2. **Solve Problems** → Answer math problems; each correct answer unlocks vehicle customization
3. **Build Vehicle** → After 10 correct answers, your customized vehicle is complete
4. **Garage** → View all your vehicles
5. **Race** → Select 2+ vehicles and race them to see which is fastest!

## Local Development

Since this is a vanilla HTML/CSS/JavaScript application, you can run it locally using any static file server:

### Option 1: Python HTTP Server
```bash
cd math-racing-game
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 2: Node.js HTTP Server
```bash
cd math-racing-game
npx http-server -p 8000
```
Then open `http://localhost:8000` in your browser.

### Option 3: VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Deployment to Vercel

This application is ready to deploy to Vercel:

1. Install Vercel CLI (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd math-racing-game
   vercel
   ```

3. Follow the prompts to deploy your application

Alternatively, you can:
- Push to GitHub and connect the repository to Vercel
- Drag and drop the `math-racing-game` folder into Vercel's web interface

## Project Structure

```
math-racing-game/
├── index.html              # Main HTML file with all screens
├── css/
│   └── styles.css          # Complete styling with animations
├── js/
│   ├── app.js              # Main application logic
│   ├── mathGenerator.js    # Math problem generation
│   ├── vehicleStorage.js   # localStorage management
│   └── vehicleRenderer.js  # SVG vehicle rendering
├── vercel.json             # Vercel deployment config
└── README.md               # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, gradients, animations, glassmorphism
- **Vanilla JavaScript**: No frameworks or dependencies
- **localStorage**: For vehicle persistence
- **SVG**: Dynamic vehicle rendering
- **Google Fonts**: Outfit font family

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Educational Value

- **Math Practice**: Age-appropriate problems for elementary students
- **Immediate Feedback**: Learn from mistakes with instant feedback
- **Gamification**: Rewards (vehicle customization) encourage continued practice
- **Creative Expression**: Vehicle customization allows personal creativity
- **Competition**: Racing adds excitement and replayability

## License

This project is open source and available for educational purposes.

---

Built with ❤️ for young learners
