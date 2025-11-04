# 🌱 Sustainable Product Recommender

> **Empowering conscious consumers to make environmentally responsible choices**

A comprehensive web application that helps users discover, evaluate, and purchase eco-friendly alternatives to everyday products. Built with modern React and TypeScript, featuring real-time sustainability calculations, personalized recommendations, and detailed environmental impact analysis.

## 🎯 **Mission**

To make sustainable living accessible and actionable by providing transparent, science-based information about product environmental impact, helping users reduce their carbon footprint one purchase at a time.

## ✨ **Key Features**

### 🔍 **Smart Product Discovery**
- **Advanced Search & Filtering**: Find products by category, sustainability score, certifications, and environmental impact
- **AI-Powered Recommendations**: Personalized suggestions based on user preferences and purchase history
- **Barcode Scanning**: Instant product lookup and sustainability analysis (planned)
- **Visual Search**: Find eco-friendly alternatives using product images (planned)

### 📊 **Real Sustainability Analytics**
- **Science-Based Scoring**: Life Cycle Assessment (LCA) methodology for accurate environmental impact
- **Carbon Footprint Calculation**: Real CO₂ emissions based on materials, manufacturing, and transportation
- **Water Usage Tracking**: Comprehensive water footprint analysis
- **Circularity Score**: Recyclability, repairability, and circular economy metrics
- **Social Impact Assessment**: Fair trade, labor practices, and community benefits

### 🛒 **Enhanced Shopping Experience**
- **Detailed Product Pages**: Comprehensive sustainability breakdowns with visual metrics
- **Comparison Tools**: Side-by-side environmental impact comparisons
- **Price in INR**: Localized pricing for Indian market
- **Wishlist & Cart**: Save and organize sustainable products
- **Order Tracking**: Monitor your sustainability journey (planned)

### 📱 **Modern User Experience**
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility First**: WCAG 2.1 AA compliant with screen reader support
- **Performance Optimized**: Fast loading with code splitting and image optimization
- **Progressive Web App**: Offline functionality and app-like experience
- **Dark/Light Mode**: Customizable interface themes (planned)

### 🎓 **Educational Content**
- **Sustainability Insights**: Learn about environmental impact and eco-friendly practices
- **Impact Visualization**: See your personal carbon footprint reduction over time
- **Certification Guide**: Understand eco-labels and certifications
- **Tips & Challenges**: Gamified sustainability goals and achievements

## 🛠 **Technology Stack**

### **Frontend**
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development with enhanced developer experience
- **Vite** - Lightning-fast build tool with HMR
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Framer Motion** - Smooth animations and micro-interactions
- **React Router** - Client-side routing with lazy loading

### **UI Components**
- **shadcn/ui** - High-quality, accessible component library
- **Lucide React** - Beautiful, customizable icons
- **Radix UI** - Unstyled, accessible UI primitives

### **State Management & Data**
- **React Context** - Global state management
- **Custom Hooks** - Reusable business logic
- **Local Storage** - Persistent user preferences
- **Service Workers** - Offline functionality and caching

### **Development & Quality**
- **ESLint** - Code linting and style enforcement
- **Prettier** - Code formatting
- **Vitest** - Fast unit testing framework
- **Testing Library** - Component testing utilities
- **TypeScript** - Static type checking

### **Performance & Optimization**
- **Code Splitting** - Route-based lazy loading
- **Image Optimization** - WebP support with fallbacks
- **Bundle Analysis** - Size monitoring and optimization
- **Service Worker** - Advanced caching strategies
- **Tree Shaking** - Dead code elimination

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn package manager

### **Installation**

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/sustainable-product-recommender.git
cd sustainable-product-recommender
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

### **Available Scripts**

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run preview         # Preview production build
npm run build:analyze   # Build with bundle analysis

# Code Quality
npm run lint            # Run ESLint
npm run type-check      # TypeScript type checking
npm test               # Run tests
npm run test:ui        # Run tests with UI
npm run test:run       # Run tests once

# Utilities
npm run clean          # Clean build artifacts
```

## 📁 **Project Structure**

```
sustainable-product-recommender/
├── 📁 public/                    # Static assets
│   ├── 📄 sw.js                 # Service worker
│   ├── 📄 offline.html          # Offline fallback page
│   └── 📄 manifest.json         # PWA manifest
├── 📁 src/
│   ├── 📁 components/           # React components
│   │   ├── 📁 ui/              # Base UI components (shadcn/ui)
│   │   ├── 📁 layout/          # Layout components (Header, Footer)
│   │   ├── 📁 product/         # Product-related components
│   │   ├── 📁 forms/           # Form components
│   │   ├── 📁 common/          # Shared components
│   │   └── 📁 dev/             # Development tools
│   ├── 📁 pages/               # Page components
│   ├── 📁 hooks/               # Custom React hooks
│   ├── 📁 context/             # React Context providers
│   ├── 📁 services/            # API and business logic
│   ├── 📁 utils/               # Utility functions
│   ├── 📁 data/                # Mock data and constants
│   ├── 📁 types/               # TypeScript definitions
│   ├── 📁 lib/                 # Library configurations
│   └── 📁 demo/                # Demo and examples
├── 📁 scripts/                  # Build and utility scripts
├── 📄 package.json             # Dependencies and scripts
├── 📄 vite.config.ts           # Vite configuration
├── 📄 tailwind.config.js       # Tailwind CSS configuration
├── 📄 tsconfig.json            # TypeScript configuration
└── 📄 README.md                # Project documentation
```

## 🧮 **Sustainability Calculation Engine**

Our application uses **real, science-based methodologies** for calculating environmental impact:

### **Calculation Methodology**
- **Life Cycle Assessment (LCA)** principles
- **Material carbon footprints** from industry databases
- **Manufacturing process emissions**
- **Transportation impact** based on distance and method
- **Packaging environmental cost**
- **Product lifespan** and end-of-life considerations

### **Data Sources** (Production Ready)
- **Ecoinvent Database** - Comprehensive LCA data
- **EPA Databases** - Environmental impact factors
- **Climatiq API** - Real-time carbon footprint data
- **Certification APIs** - USDA Organic, Fair Trade verification
- **Supply Chain Tracking** - Blockchain-based transparency

### **Metrics Calculated**
- **CO₂ Emissions** (kg CO₂ equivalent)
- **Water Usage** (liters)
- **Sustainability Score** (0-100)
- **Circularity Score** (recyclability + repairability)
- **Social Impact Score** (fair trade + labor practices)

## 🎨 **Design System**

### **Color Palette**
- **Primary Green**: `#22c55e` - Represents growth and sustainability
- **Secondary Colors**: Various shades of green for eco-friendly feel
- **Neutral Grays**: For text and backgrounds
- **Accent Colors**: Blue for trust, orange for energy

### **Typography**
- **Font Family**: System fonts for performance and accessibility
- **Font Sizes**: Responsive scale from 12px to 48px
- **Font Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### **Accessibility**
- **WCAG 2.1 AA** compliance
- **Color contrast** ratios meet accessibility standards
- **Screen reader** support with proper ARIA labels
- **Keyboard navigation** for all interactive elements
- **Focus indicators** for better usability

## 🔮 **Roadmap & Future Features**

### **Phase 1: Enhanced Frontend** ✅
- [x] Modern React application with TypeScript
- [x] Responsive design with Tailwind CSS
- [x] Product catalog with search and filtering
- [x] Real sustainability calculations
- [x] Performance optimizations

### **Phase 2: Backend Integration** 🚧
- [ ] Node.js/Express API server
- [ ] PostgreSQL database with product data
- [ ] User authentication and profiles
- [ ] Shopping cart and checkout
- [ ] Admin panel for product management

### **Phase 3: Advanced Features** 📋
- [ ] AI-powered personalized recommendations
- [ ] Barcode scanning for instant product lookup
- [ ] Social features (reviews, sharing)
- [ ] Gamification (sustainability challenges)
- [ ] Mobile app (React Native)

### **Phase 4: Marketplace** 🎯
- [ ] Multi-vendor marketplace
- [ ] Payment integration (Stripe/Razorpay)
- [ ] Order management and tracking
- [ ] Seller dashboard and analytics
- [ ] Supply chain transparency features

## 🤝 **Contributing**

We welcome contributions from developers, designers, and sustainability experts!

### **How to Contribute**
1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### **Development Guidelines**
- Follow **TypeScript** best practices
- Write **tests** for new features
- Ensure **accessibility** compliance
- Follow **commit message** conventions
- Update **documentation** as needed

### **Areas for Contribution**
- 🐛 **Bug fixes** and performance improvements
- ✨ **New features** and enhancements
- 📚 **Documentation** improvements
- 🎨 **UI/UX** design enhancements
- 🧪 **Testing** and quality assurance
- 🌍 **Sustainability data** and calculations

## 📄 **License**

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first approach
- **shadcn/ui** for beautiful, accessible components
- **Sustainability experts** for guidance on environmental calculations
- **Open source community** for inspiration and tools

## 📞 **Contact & Support**

- **GitHub Issues**: [Report bugs or request features](https://github.com/yourusername/sustainable-product-recommender/issues)
- **Email**: your.email@example.com
- **Twitter**: [@yourusername](https://twitter.com/yourusername)

---

<div align="center">

**🌱 Made with ❤️ for a sustainable future 🌍**

[⭐ Star this repo](https://github.com/yourusername/sustainable-product-recommender) • [🐛 Report Bug](https://github.com/yourusername/sustainable-product-recommender/issues) • [💡 Request Feature](https://github.com/rutujag2710/sustainable-product-recommender/issues)

</div>