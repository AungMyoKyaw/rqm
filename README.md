# Random Quote Machine

A simple, elegant random quote generator that fetches inspiring quotes from an external API and allows users to share them on Twitter.

## Demo

Live demo available at: https://rqm.aungmyokyaw.com

## Features

- Fetches random quotes from the Quotable API
- Animated quote transitions
- Share quotes directly to Twitter
- Responsive design
- Clean, modern UI
- Accessibility-friendly (ARIA labels, semantic HTML)

## Technologies Used

- HTML5
- CSS3 / SCSS
- JavaScript (ES6+)
- jQuery 3.7.1
- Animate.css 4.1.1
- [Quotable API](https://api.quotable.io)

## Getting Started

### Prerequisites

- A modern web browser
- A local web server (optional, for development)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AungMyoKyaw/rqm.git
   cd rqm
   ```

2. Open `index.html` in your browser, or serve it locally:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js (with http-server installed)
   npx http-server
   ```

3. Navigate to `http://localhost:8000` in your browser

## Usage

- Click **New Quote** to fetch a new random quote
- Click **Tweet** to share the current quote on Twitter

## API Reference

This project uses the [Quotable API](https://api.quotable.io) to fetch random quotes.

### Endpoint

```
GET https://api.quotable.io/random
```

### Response

```json
{
  "content": "The quote text",
  "author": "Author name",
  "length": 123
}
```

## Project Structure

```
rqm/
├── index.html          # Main HTML file
├── css/
│   ├── style.css       # Compiled CSS
│   ├── style.scss      # SCSS source
│   └── _juice.scss     # SCSS mixins library
├── js/
│   └── index.js        # Main JavaScript file
└── README.md           # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Aung Myo Kyaw**

- GitHub: [@AungMyoKyaw](https://github.com/AungMyoKyaw)
- Website: https://aungmyokyaw.com

## Acknowledgments

- [Quotable API](https://api.quotable.io) for providing free random quotes
- [Animate.css](https://animate.style/) for smooth animations
