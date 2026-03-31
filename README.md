### Carpool Fuel Splitter

A minimal, Cyberpunk-themed web utility built with Astro for calculating gas share contributions. This project provides a streamlined tool for personal use, focusing on fast calculations and a Neo-Tokyo aesthetic.

## Features

* **Responsive Design**: Mobile-first UI that adapts to a full-screen application on devices 600px and smaller.
* **System-Aware Themes**: Automatic switching between Neon-Dark and High-Contrast Light modes based on OS settings.
* **Clean Geometry**: Sharp, cyberpunk-inspired layout with a 30px square grid background.
* **Zero-Dependency Logic**: Lightweight client-side calculations with no external tracking or heavy libraries.

## Project Structure

```text
/
├── public/          # Static assets (favicons, etc.)
├── src/
│   ├── components/  # CarpoolCalculator.astro logic
│   ├── styles/      # calculator.css (Theming and Layout)
│   ├── layouts/     # Base HTML structure
│   └── pages/       # index.astro entry point
└── package.json
```

## Setup and Installation

### Local Development

1. **Clone the repository:**
   ```sh
   git clone https://github.com/Ramen96/carpoolCalculator.git
   cd carpoolCalculator
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Start the development server:**
   ```sh
   npm run dev
   ```
   Access the local instance at `http://localhost:4321`.

### Production Build

To generate an optimized static build of the project:
```sh
npm run build
```
The production-ready files will be located in the `./dist/` directory.

## License

This project is open-source and available under the MIT License. Feel free to clone, modify, and use it for your own trips.
