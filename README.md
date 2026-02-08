# Bootstrap Customizer

A comprehensive full-stack tool for customizing Bootstrap 5.3 framework. Frontend engineers and designers can customize theme colors, spacing, CSS variables, select specific components for optimization, and download optimized CSS/JS bundles.

## Features

- **Theme Customization**: Customize all Bootstrap colors (primary, secondary, success, danger, warning, info, light, dark)
- **Spacing Scale**: Adjust Bootstrap's spacing system (xs, sm, md, lg, xl, xxl)
- **CSS Variables**: Define custom CSS variables for extended theming
- **Component Selection**: Choose which Bootstrap components to include in your bundle (Accordion, Alert, Badge, Button, Card, Carousel, Dropdown, Form, List Group, Modal, Navbar, Pagination, Progress, Table, Tooltip, Offcanvas)
- **Bundle Optimization**: Generate optimized CSS and JavaScript bundles based on selected components
- **ZIP Download**: Download your customized Bootstrap as a compressed package

## Technology Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Styling**: Sass (SCSS)
- **Build & Compression**: Archiver

## Project Structure

```
bootstrap-tool/
├── client/                    # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── styles/          # CSS stylesheets
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                   # Node.js/Express backend
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route controllers
│   │   ├── utils/          # Helper utilities
│   │   └── index.js        # Server entry point
│   ├── uploads/            # Temporary upload directory
│   ├── downloads/          # Generated file storage
│   ├── .env
│   └── package.json
├── .github/
│   └── copilot-instructions.md
├── .vscode/                # VS Code configuration
├── .gitignore
├── package.json            # Monorepo root
└── README.md
```

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
cd bootstrap-tool
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development Mode

Start both server and client in development mode:

```bash
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Start server
npm run server

# Terminal 2 - Start client
npm run client
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

### Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## How to Use the Tool

1. **Customize Colors**: Select custom colors for all Bootstrap theme colors using the color picker or hex input
2. **Adjust Spacing**: Modify the Bootstrap spacing scale values
3. **Select Components**: Choose which Bootstrap components you want in your download
4. **Generate**: Click "Generate Customization" to create your customized Bootstrap
5. **Download**: Click "Download Package" to get your optimized Bootstrap as a ZIP file

## API Endpoints

### POST `/api/customize/generate`

Generate customized Bootstrap configuration.

**Request Body:**
```json
{
  "colors": {
    "primary": "#0d6efd",
    "secondary": "#6c757d",
    ...
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    ...
  },
  "components": ["button", "card", "modal", ...]
}
```

**Response:**
```json
{
  "success": true,
  "customizationId": "uuid",
  "message": "Bootstrap customization generated successfully",
  "preview": {
    "cssSize": 45678,
    "jsSize": 23456
  }
}
```

### GET `/api/customize/download/:id`

Download the customized Bootstrap package as ZIP.

## Bootstrap References

- [Bootstrap 5.3 Documentation](https://getbootstrap.com/docs/5.3/)
- [Bootstrap Customization Guide](https://getbootstrap.com/docs/5.3/customize/overview/)
- [Bootstrap Optimization Guide](https://getbootstrap.com/docs/5.3/customize/optimize/)

## Development Guidelines

### Adding New Features

1. Update corresponding component in `client/src/components/`
2. Create new API endpoint in `server/src/routes/` if needed
3. Update `server/src/controllers/` with business logic
4. Update `server/src/utils/bootstrapHelpers.js` for Bootstrap-related logic

### Component Customization

Bootstrap components can be customized by:
- Modifying SCSS variables in the server helper functions
- Updating the component selector list with new Bootstrap 5.3 components
- Extending the color and spacing customization options

## Troubleshooting

### Port Already in Use

If ports 5000 or 5173 are already in use:
```bash
# Change server port
PORT=5001 npm run server

# Change client port in vite.config.js
```

### CORS Issues

Ensure the server's CORS settings match your frontend URL in `server/src/index.js`

### Build Errors

Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Future Enhancements

- [ ] Live preview of customized Bootstrap
- [ ] Save/Load customization presets
- [ ] Export as different file formats (CSS, SCSS, JSON)
- [ ] Integration with Bootstrap's official CDN
- [ ] Support for Bootstrap plugins and utilities
- [ ] Advanced typography customization
- [ ] Grid system customization
- [ ] Dark mode theme builder

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this tool for your projects.

## Support

For issues, questions, or suggestions, please create an issue in the repository.
