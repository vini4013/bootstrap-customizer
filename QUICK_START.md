# Bootstrap Customizer - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Servers
```bash
npm run dev
```

This command will start:
- **Frontend**: http://localhost:5173 (React UI with Vite)
- **Backend**: http://localhost:5000 (Express API server)

### Step 3: Open the Application
Navigate to **http://localhost:5173** in your browser and start customizing Bootstrap!

---

## 📋 Available Commands

### Development
```bash
npm run dev        # Start both server and client (recommended)
npm run server     # Start backend server only
npm run client     # Start frontend client only
```

### Production
```bash
npm run build      # Build the project
npm start          # Start production server
```

---

## 🎨 How to Use the Tool

1. **Customize Colors**
   - Click color picker or enter hex values
   - Supports all Bootstrap 5.3 theme colors
   - Changes apply in real-time

2. **Adjust Spacing**
   - Modify the spacing scale (xs, sm, md, lg, xl, xxl)
   - Use CSS units (rem, px, em, etc.)

3. **Select Components**
   - Check/uncheck Bootstrap components you need
   - Reduces final bundle size
   - Use "Select All" and "Deselect All" buttons for quick actions

4. **Generate Bundle**
   - Click "Generate Customization"
   - Server compiles your custom SCSS
   - Generates optimized CSS and JS

5. **Download**
   - Click "Download Package"
   - Receives ZIP with customized Bootstrap
   - Extract and use in your projects

---

## 🏗️ Project Structure

```
bootstrap-tool/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── components/ # UI components
│   │   ├── pages/      # Page components
│   │   ├── services/   # API service
│   │   └── styles/     # CSS files
│   └── vite.config.js
├── server/              # Express backend
│   ├── src/
│   │   ├── routes/     # API routes
│   │   ├── controllers/ # Business logic
│   │   ├── utils/      # Helpers
│   │   └── index.js    # Server entry
│   └── .env
└── package.json        # Monorepo config
```

---

## 🔧 Troubleshooting

### Port Already in Use
If port 5173 or 5000 is in use:

```bash
# Kill process on port
lsof -ti:5000 | xargs kill -9    # macOS/Linux

# Or use different port
PORT=5001 npm run server
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
Check that backend URL in `client/.env` matches your server URL.

---

## 📚 Bootstrap Documentation References

- [Bootstrap 5.3 Docs](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Bootstrap Customization](https://getbootstrap.com/docs/5.3/customize/overview/)
- [Bootstrap Optimization](https://getbootstrap.com/docs/5.3/customize/optimize/)

---

## ✨ Features

✅ Theme color customization (8 base colors)  
✅ Spacing scale customization  
✅ Component selection for optimization  
✅ SCSS to CSS compilation  
✅ ZIP bundle generation  
✅ Download optimized Bootstrap  
✅ Responsive UI design  
✅ Real-time preview feedback  

---

## 🎯 Next Steps

1. Explore the UI and customize Bootstrap
2. Generate your first customization
3. Download and extract the package
4. Use the customized Bootstrap in your projects

Happy customizing! 🎉
