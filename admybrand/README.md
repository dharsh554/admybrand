# AdMyBrand - Analytics Dashboard

A modern, responsive analytics dashboard for digital marketing insights built with Next.js, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎨 Design & UI
- **Modern Dark/Light Theme** - Seamless theme switching with system preference detection
- **Responsive Design** - Mobile-first approach with desktop optimization
- **Cool-toned Color Palette** - Inspired by Notion, Linear, and Vercel
- **8px Grid System** - Consistent spacing and layout
- **Smooth Animations** - Micro-interactions and transitions

### 📊 Dashboard Components
- **Key Metrics Cards** - Revenue, Users, Conversions, Growth Rate with trend indicators
- **Interactive Charts** - Line, bar, and pie/donut charts with Recharts
- **Data Table** - Sortable, filterable, and paginated campaign data
- **Real-time Indicator** - Live data status with pulse animation
- **Export Functionality** - CSV and PDF export options

### 📱 Mobile Experience
- **Collapsible Sidebar** - Space-efficient navigation
- **Floating Action Button** - Quick access to export functions
- **Swipeable Charts** - Touch-friendly chart navigation
- **Bottom Sheet Style** - Mobile-optimized data table

### 🛠 Technical Features
- **TypeScript** - Full type safety and developer experience
- **Server Components** - Optimized performance with Next.js 14
- **Component Architecture** - Modular and reusable components
- **Accessibility** - WCAG compliant with keyboard navigation
- **Performance** - Optimized bundle size and loading

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd admybrand
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Project Structure

```
admybrand/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Dashboard page
│   ├── components/            # Reusable components
│   │   ├── dashboard/         # Dashboard-specific components
│   │   │   ├── charts.tsx     # Chart components
│   │   │   ├── data-table.tsx # Data table with filtering
│   │   │   ├── floating-action-button.tsx
│   │   │   └── metric-card.tsx
│   │   ├── layout/            # Layout components
│   │   │   ├── navbar.tsx     # Top navigation
│   │   │   └── sidebar.tsx    # Side navigation
│   │   ├── providers/         # Context providers
│   │   │   └── theme-provider.tsx
│   │   └── ui/                # Base UI components
│   │       └── button.tsx     # Button component
│   └── lib/                   # Utilities and helpers
│       └── utils.ts           # Helper functions
├── tailwind.config.ts         # Tailwind configuration
└── package.json
```

## 🎨 Design System

### Color Palette
- **Primary**: Cool blue (#0ea5e9) - Trust and professionalism
- **Secondary**: Purple (#a855f7) - Creativity and innovation
- **Success**: Green (#22c55e) - Positive metrics
- **Warning**: Amber (#f59e0b) - Attention needed
- **Error**: Red (#ef4444) - Critical issues

### Typography
- **Font Family**: Inter - Clean and modern
- **Scale**: Consistent type scale from 12px to 60px
- **Weight**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Spacing
- **Grid System**: 8px base unit
- **Components**: 4px, 8px, 12px, 16px, 24px, 32px, 48px
- **Layout**: Consistent margins and padding

## 📊 Components

### Metric Cards
Display key performance indicators with:
- Formatted values (currency, numbers, percentages)
- Trend indicators (up/down arrows)
- Color-coded changes
- Icon representations

### Charts
Interactive data visualizations:
- **Line Chart**: Time-series data with metric switching
- **Bar Chart**: Monthly performance comparison
- **Pie Chart**: Traffic source distribution
- **Responsive**: Adapts to screen size

### Data Table
Advanced table functionality:
- **Sorting**: Click column headers to sort
- **Filtering**: Date range and text search
- **Pagination**: Configurable page sizes
- **Export**: CSV and PDF download

### Navigation
- **Sidebar**: Collapsible with icons and labels
- **Navbar**: Search, notifications, theme toggle, profile
- **Mobile**: Hamburger menu and overlay

## 🔧 Customization

### Themes
Modify `tailwind.config.ts` to customize:
- Color palette
- Spacing scale
- Typography
- Border radius
- Shadows

### Components
Each component accepts:
- `className` prop for styling
- Data props for content
- Event handlers for interactions
- Variant props for different styles

### Mock Data
Update `src/lib/utils.ts` `generateMockData()` function to:
- Change metric values
- Modify chart data
- Update table content
- Adjust time ranges

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Other Platforms
```bash
npm run build
npm start
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Design Inspiration**: Notion, Linear, Vercel
- **Icons**: Lucide React
- **Charts**: Recharts
- **Styling**: Tailwind CSS
- **Framework**: Next.js

---

Built with ❤️ for modern digital marketing teams.
