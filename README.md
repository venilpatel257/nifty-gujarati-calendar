# NIFTY 50 Gujarati Calendar - Frontend Version

A complete frontend (HTML/CSS/JavaScript) version of the NIFTY 50 Gujarati Calendar with advanced historical statistical analysis. This version can be deployed to GitHub Pages or any static hosting service.

## Features

### Core Functionality
- Historical NIFTY 50 data tracking for Gujarati calendar months
- Month-wise analysis for Amavasya and Purnima
- Interactive modal-based analytics dashboard
- No backend required - all data stored in JSON

### Advanced Analytics
- Direction probability calculations (UP/DOWN/Unchanged)
- Average market movement analysis
- Volatility analysis with percentiles
- Historical pattern analysis
- Interactive Chart.js visualizations
- Market behavior summary

### Technical Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid and Flexbox
- **JavaScript (ES6+)** - Analytics engine and interactivity
- **Chart.js 4.4.0** - Data visualization
- **JSON** - Data storage (no database required)

## File Structure

```
frontend/
├── index.html              # Main page with month grid
├── styles.css              # Combined styling
├── analytics.js            # JavaScript analytics engine
└── data/
    └── nifty-data.json      # Historical market data
```

## Deployment Options

### 1. GitHub Pages (Recommended)

#### Prerequisites
- GitHub account
- Git installed on your system

#### Steps to Deploy

1. **Initialize Git Repository**
   ```bash
   cd C:\wamp64\www\niftyproject\frontend
   git init
   git add .
   git commit -m "Initial commit - NIFTY 50 Gujarati Calendar Frontend"
   ```

2. **Create GitHub Repository**
   - Go to github.com
   - Click "New repository"
   - Name it (e.g., `nifty-gujarati-calendar`)
   - Make it Public
   - Click "Create repository"

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/nifty-gujarati-calendar.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to repository settings on GitHub
   - Click "Pages" in left sidebar
   - Under "Source", select "Deploy from a branch"
   - Select "main" branch
   - Click "Save"

5. **Access Your Website**
   - After 1-2 minutes, your site will be available at:
   - `https://YOUR_USERNAME.github.io/nifty-gujarati-calendar/`

### 2. Netlify (Alternative)

1. Drag and drop the `frontend` folder to Netlify
2. Or connect GitHub repository to Netlify

### 3. Vercel (Alternative)

1. Import GitHub repository to Vercel
2. Auto-deploys on push

## Updating Data

To update the historical data:

1. **Export from MySQL (if you have the PHP version)**
   ```php
   // Create export script
   <?php
   require_once 'config.php';
   $stmt = db()->query("SELECT * FROM festival_records");
   $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
   echo json_encode($data, JSON_PRETTY_PRINT);
   ?>
   ```

2. **Update nifty-data.json**
   - Place the exported JSON in `frontend/data/nifty-data.json`
   - Commit and push to GitHub

3. **Auto-deploy**
   - GitHub Pages will automatically rebuild your site

## Adding New Data Manually

To add new records to `nifty-data.json`:

```json
{
  "gujarati_month": "Kartak",
  "festival_type": "Amavasya",
  "year": 2027,
  "festival_date": "2027-11-18",
  "market_data_date": "2027-11-18",
  "opening_point": 25000.00,
  "closing_point": 25100.00,
  "previous_close": 24900.00,
  "point_change": 200.00,
  "percent_change": 0.803,
  "direction": "UP",
  "status": "Trading day",
  "notes": "Exact date",
  "high_point": 25200.00,
  "low_point": 24800.00
}
```

Add this to the array in `nifty-data.json`.

## Customization

### Change Colors
Edit `styles.css` and modify the color variables in `.amavasya` and `.purnima` classes.

### Add More Months
Edit `analytics.js` and add to the `MONTHS` array:
```javascript
const MONTHS = ['Kartak', 'Magshar', 'Posh', 'Maha', 'Fagun', 'Chaitra', 'Vaishakh', 'Jeth', 'Ashadh', 'Shravan', 'Bhadarvo', 'Aaso'];
```

### Customize Charts
Edit the chart configurations in `analytics.js` in the `renderCharts` function.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

## Performance

- Fast loading (no database queries)
- All calculations client-side
- Responsive design
- CDN-hosted Chart.js

## Limitations vs PHP Version

**Removed in Frontend Version:**
- Admin panel (cannot securely edit data without backend)
- Real-time database updates
- User authentication
- CRUD operations

**Workarounds:**
- Manual JSON file updates
- Use GitHub to manage data
- Rebuild on data changes

## Support

For issues or questions:
1. Check the console for JavaScript errors
2. Verify `nifty-data.json` is properly formatted
3. Ensure Chart.js CDN is accessible
4. Test data formatting

## License

This project is for educational and research purposes. Market data is for informational purposes only and should not be considered as financial advice.

## Credits

**Founder:** Pinakin Patel  
**Developer:** Venil Patel
