# uidashborad_juspay

# 📊 Modern Dashboard Application

A fully responsive, feature-rich dashboard application built with React and Material-UI, designed to work seamlessly across all devices (mobile, tablet, and desktop).

## 🚀 Live Demo

**Deployed Application:** [https://68ce6c5fe5f1d10008acd002--taupe-begonia-10bf80.netlify.app/]

## ✨ Features

### 🎨 **Modern UI/UX**

- **Dark/Light Theme Toggle** - Seamless theme switching with persistent preferences
- **Responsive Design** - Optimized for mobile, tablet, and desktop devices
- **Material-UI Components** - Modern, accessible, and customizable components
- **Clean & Intuitive Interface** - User-friendly design with excellent visual hierarchy

### 📱 **Responsive Navigation**

- **Mobile-First Sidebar** - Collapsible drawer navigation for mobile devices
- **Desktop Sidebar** - Permanent sidebar for larger screens
- **Dynamic Breadcrumbs** - Context-aware navigation showing current page
- **Touch-Friendly** - Optimized for touch interactions on mobile devices

### 📊 **Dashboard Pages**

- **Default Page** - Order management with advanced filtering and sorting
- **eCommerce Page** - Analytics dashboard with charts and statistics
- **Dynamic Content** - Page-specific content and sidebar visibility

### 🔔 **Interactive Notifications**

- **Real-time Notifications** - Add/remove notifications dynamically
- **Smart Right Sidebar** - Context-aware sidebar with notifications, activities, and contacts
- **Mobile Drawer** - Right sidebar becomes a drawer on mobile devices
- **No Scroll Design** - Limited content display without scrolling

### 📈 **Data Management**

- **Order List Management** - Search, filter, sort, and paginate orders
- **Statistics Cards** - Key metrics and performance indicators
- **Interactive Charts** - Revenue, sales, and location-based visualizations
- **Contact Management** - User contact list with avatars

## 🛠️ **Technology Stack**

### **Frontend Framework**

- **React 18.2.0** - Modern React with hooks and functional components
- **Material-UI 5.15.0** - Component library and design system
- **Emotion** - CSS-in-JS styling solution

### **Charts & Visualization**

- **MUI X Charts 6.18.1** - Advanced charting components
- **Bar Charts** - Revenue and performance data
- **Line Charts** - Trend analysis
- **Pie Charts** - Distribution and percentage data

### **Development Tools**

- **Create React App** - Zero-configuration build tool
- **ESLint** - Code linting and quality assurance
- **Babel** - JavaScript transpilation

## 📁 **Project Structure**

```
src/
├── components/           # Reusable UI components
│   ├── Sidebar.js       # Responsive navigation sidebar
│   ├── Header.js        # Top navigation with search & theme toggle
│   ├── RightSidebar.js  # Dynamic notifications & contacts panel
│   ├── OrderList.js     # Order management table component
│   ├── StatsCards.js    # Statistics display cards
│   └── Charts.js        # Data visualization components
├── pages/               # Page-level components
│   └── OrderListPage.js # Order management page wrapper
├── contexts/            # React Context providers
│   └── ThemeContext.js  # Dark/light theme state management
├── assets/              # Static assets
│   ├── icons/           # Custom icons and images
│   │   ├── sidebar/     # Navigation icons (light & dark themes)
│   │   ├── notification/ # Notification icons
│   │   ├── activity/    # Activity avatars
│   │   └── contacts/    # Contact avatars
│   └── world.svg        # World map visualization
├── theme.js             # Material-UI theme configuration
├── App.js               # Main application component
└── index.js             # Application entry point
```

## 🚀 **Getting Started**

### **Prerequisites**

- Node.js 16+
- npm or yarn package manager

### **Installation & Setup**

1. **Clone the repository**

   ```bash
   git clone [your-repo-url]
   cd juspay-ui
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**

   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### **Build for Production**

```bash
npm run build
npm run serve
```

## 📱 **Responsive Design**

### **Mobile (< 768px)**

- Hamburger menu navigation
- Temporary sidebar drawer
- Right sidebar as drawer
- Search icon instead of search field
- Touch-optimized interactions

### **Tablet (768px - 1024px)**

- Permanent sidebar
- Full search functionality
- Complete breadcrumb navigation
- Right sidebar visible on eCommerce page

### **Desktop (> 1024px)**

- Full sidebar always visible
- Complete search functionality
- Full breadcrumb with all elements
- Right sidebar always visible on eCommerce page

## 🎯 **Key Features Explained**

### **Dynamic Navigation**

- **Page Switching**: Seamless navigation between Default (Order List) and eCommerce pages
- **Breadcrumb Updates**: Dynamic breadcrumbs that reflect current page
- **Mobile Optimization**: Touch-friendly navigation with proper state management

### **Order Management System**

- **Search & Filter**: Real-time search across all order fields
- **Sorting**: Multi-column sorting with visual indicators
- **Pagination**: Efficient data loading with configurable page sizes
- **Selection**: Multi-select functionality with checkboxes

### **Interactive Notifications**

- **Add Notifications**: Click + button to add random notifications
- **Remove Notifications**: Click × to dismiss individual notifications
- **Auto-limit**: Maximum 3 notifications displayed at once
- **No Scroll**: Content fits within sidebar height

### **Theme System**

- **Dark/Light Modes**: Complete theme switching
- **Persistent State**: Theme preference saved across sessions
- **Consistent Styling**: All components respect theme settings

## 🔧 **Customization**

### **Adding New Pages**

1. Create component in `src/pages/`
2. Add route in `App.js` renderPageContent
3. Update sidebar navigation in `Sidebar.js`

### **Modifying Themes**

- Edit `src/theme.js` for theme configuration
- Update `ThemeContext.js` for theme logic
- Customize component styles in respective files

### **Adding New Features**

- Create components in `src/components/`
- Use Material-UI components for consistency
- Follow existing patterns for state management

## 📊 **Performance Features**

- **Lazy Loading**: Components loaded as needed
- **Optimized Rendering**: React.memo and useMemo for performance
- **Responsive Images**: Optimized asset loading
- **Efficient State Management**: Context API for global state

## 🎨 **Design System**

- **Color Palette**: Consistent color scheme across themes
- **Typography**: Material-UI typography scale
- **Spacing**: 8px grid system for consistent spacing
- **Icons**: Custom icon set with light/dark variants

**Built with ❤️(Akash) using React, Material-UI, and modern web technologies.**
