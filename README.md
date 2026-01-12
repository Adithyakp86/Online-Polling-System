# Online Polling System - PollPro

A professional, modern online polling system built with vanilla HTML, CSS, and JavaScript. Create, share, and manage polls with real-time results and analytics.

![PollPro](https://img.shields.io/badge/PollPro-Professional-blue) ![Version](https://img.shields.io/badge/version-1.0.0-green) ![License](https://img.shields.io/badge/license-MIT-orange)

## 🌟 Features

- **Create Polls**: Easy-to-use interface for creating professional polls
- **Multiple Options**: Support for multiple choice and single choice polls
- **Real-time Results**: View poll results with beautiful visualizations
- **Category System**: Organize polls by categories (Business, Technology, Education, etc.)
- **Search & Filter**: Find polls quickly with search and category filters
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Professional UI**: Clean, modern design suitable for MNC companies
- **Local Storage**: All data stored locally in the browser
- **Vote Tracking**: Prevent duplicate voting with email verification option

## 📁 Project Structure

```
Online-Polling-System/
├── index.html          # Home page
├── create-poll.html    # Create new poll page
├── polls.html          # Browse all polls page
├── view-poll.html      # View individual poll and vote
├── css/
│   └── style.css      # Main stylesheet
├── js/
│   ├── app.js         # Core application and storage management
│   ├── index.js       # Home page functionality
│   ├── create-poll.js # Poll creation functionality
│   ├── polls.js       # Poll listing and filtering
│   └── view-poll.js   # Poll viewing and voting
├── package.json       # Project dependencies
└── README.md          # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for running a local server)

### Installation

1. **Clone or download the repository**
   ```bash
   git clone https://github.com/yourusername/online-polling-system.git
   cd online-polling-system
   ```

2. **Install dependencies (optional)**
   ```bash
   npm install
   ```

3. **Run the application**

   **Option 1: Using npm script**
   ```bash
   npm start
   ```
   This will start a local server at `http://localhost:8080`

   **Option 2: Using any web server**
   - Simply open `index.html` in your browser, or
   - Use Python: `python -m http.server 8000`
   - Use PHP: `php -S localhost:8000`

## 📖 Usage Guide

### Creating a Poll

1. Navigate to the "Create Poll" page
2. Enter a poll title (required)
3. Add a description (optional)
4. Add at least 2 options (you can add more)
5. Select a category
6. Configure settings:
   - Allow multiple selections
   - Show results immediately
   - Require email to vote
7. Click "Create Poll"

### Voting on a Poll

1. Browse polls from the "View Polls" page
2. Click on any poll to view details
3. Select your preferred option(s)
4. Click "Submit Vote"
5. View real-time results (if enabled)

### Features Explained

- **Multiple Selections**: When enabled, voters can select multiple options
- **Show Results**: When enabled, results are displayed immediately after voting
- **Email Verification**: When enabled, requires email to prevent duplicate voting
- **Categories**: Organize polls for better discoverability

## 🎨 Design Features

- **Professional Header**: Sticky navigation with logo and menu
- **Modern Footer**: Comprehensive footer with links and contact information
- **Responsive Layout**: Adapts to all screen sizes
- **Smooth Animations**: Professional transitions and hover effects
- **Color Scheme**: Professional blue theme suitable for corporate use
- **Icon Integration**: Font Awesome icons for better UX

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Vanilla JavaScript, no frameworks
- **Font Awesome**: Icon library
- **LocalStorage API**: Client-side data persistence

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 🔧 Customization

### Changing Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #2563eb;
    --primary-dark: #1e40af;
    /* ... other variables */
}
```

### Adding Categories

Edit the category select in `create-poll.html` and `polls.js`:

```html
<option value="your-category">Your Category</option>
```

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👥 Authors

- **PollPro Team** - Initial work

## 🙏 Acknowledgments

- Font Awesome for icons
- Modern web standards and best practices

## 📧 Contact

For support, email support@pollpro.com or create an issue in the repository.

---

**Made with ❤️ for professional polling solutions**
