# DiaBites - Smart Nutrition & Diabetes Management Platform

A modern, SaaS-based web application designed for anyone managing their nutrition and health, with specialized features for individuals with diabetes (Type 1, Type 2, or prediabetes).

![DiaBites](https://img.shields.io/badge/Version-1.0.0-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Features

### 🎯 Core Features (Free)

- **Personalized Profile Management**
  - Age, weight, height, and activity level tracking
  - Automated BMR (Basal Metabolic Rate) calculation using Mifflin-St Jeor Equation
  - TDEE (Total Daily Energy Expenditure) calculation
  - Daily calorie and carbohydrate recommendations
  - BMI calculation and categorization
  - Dietary goal setting (maintain, lose, gain weight, glucose control)

- **Comprehensive Food Database**
  - 40+ foods with complete nutritional information
  - Carbohydrate counts per serving
  - Glycemic Index (GI) ratings (Low/Medium/High)
  - Protein and fat content
  - Searchable and filterable interface

- **Meal Planning System**
  - Create custom meals with multiple food items
  - Real-time nutritional calculation
  - Save meals for future reference
  - Track daily meals and nutrition
  - Visual meal history

- **Glucose Tracking**
  - Log blood glucose readings with timestamps
  - Multiple reading types (fasting, before/after meals, bedtime)
  - Visual trend analysis with interactive charts
  - 7-day average glucose calculation
  - Color-coded readings (normal/warning/danger)
  - Target range visualization (80-130 mg/dL)

- **Gamification & Motivation**
  - Meal logging streaks
  - Reward points system
  - Achievement tracking
  - Daily health metrics dashboard

- **Data Persistence**
  - All data stored locally using localStorage
  - No account creation required
  - Privacy-focused design

### ⭐ Premium Features (Coming Soon)

- Advanced Analytics & Reports
- Family Sharing (up to 5 members)
- Direct Nutritionist Support
- Meal Plan Export & Print
- AI-Powered Meal Suggestions
- Priority Customer Support

## Technical Architecture

### Technology Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Storage**: Browser localStorage API
- **Charts**: Custom Canvas-based visualizations
- **Design**: Mobile-first responsive design

### Design System

**Color Palette (Health-focused)**
- Primary Green: #4CAF50 (health, wellness)
- Amber Warning: #FFA726 (caution)
- Red Danger: #EF5350 (alert)
- Blue-Grey: #607D8B (neutral, professional)
- Premium Gold: #FFD700 (premium features)

**Design Principles**
- Soft shadows for depth
- Rounded corners (6px-16px)
- Smooth transitions (150ms-400ms)
- Accessible color contrasts
- Contemporary, clean aesthetics

## File Structure

```
diabites/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling system
├── app.js              # Application logic and functionality
└── README.md           # Documentation
```

## Key Calculations

### BMR (Basal Metabolic Rate)
- **Men**: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5
- **Women**: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161

### TDEE (Total Daily Energy Expenditure)
- Sedentary (little/no exercise): BMR × 1.2
- Lightly active (1-3 days/week): BMR × 1.375
- Moderately active (3-5 days/week): BMR × 1.55
- Very active (6-7 days/week): BMR × 1.725
- Extra active (physical job + exercise): BMR × 1.9

### Calorie Adjustments
- **Weight Loss**: TDEE × 0.8 (20% deficit)
- **Weight Gain**: TDEE × 1.1 (10% surplus)
- **Maintenance**: TDEE

### Macronutrient Distribution
- **Carbohydrates**: 45% of daily calories (÷ 4 cal/g = grams)
- Recommended for diabetes management and balanced nutrition

### BMI (Body Mass Index)
- BMI = weight (kg) / [height (m)]²
- Categories: Underweight (<18.5), Normal (18.5-24.9), Overweight (25-29.9), Obese (≥30)

## Gamification System

### Reward Points
- Logging a meal: +10 points
- Glucose reading: +5 points
- Target range reading: +15 points bonus
- Streak days: +50 points per day

### Meal Streak
- Consecutive days with at least one logged meal
- Resets if a day is missed
- Encourages daily engagement

## Usage Guide

### Getting Started

1. **Open the Application**
   - Open `index.html` in any modern web browser
   - No installation or server required

2. **Complete Your Profile**
   - Navigate to the "Profile" tab
   - Fill in personal information
   - Save to receive personalized recommendations

3. **Track Your Meals**
   - Go to "Meals" tab
   - Browse or search the food database
   - Click "Create Custom Meal"
   - Add foods and save your meal

4. **Monitor Glucose Levels**
   - Navigate to "Track Glucose" tab
   - Click "Add Reading"
   - Enter your glucose value and timing
   - View trends on the 7-day chart

5. **View Your Progress**
   - Dashboard shows key metrics
   - Track streaks and points
   - Monitor daily carb intake

## Browser Compatibility

- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Opera (v76+)

## Responsive Design

- **Desktop**: Full-featured experience (1200px+)
- **Tablet**: Optimized layout (768px-1199px)
- **Mobile**: Touch-friendly interface (<768px)

## Data Privacy

DiaBites stores all data locally in your browser:
- No data sent to external servers
- No account creation required
- Data persists between sessions
- Clear browser storage to reset

## Food Database

The application includes 40+ foods across categories:
- **Fruits**: Apple, Banana, Orange, Berries, etc.
- **Vegetables**: Broccoli, Spinach, Carrots, etc.
- **Grains**: Rice, Quinoa, Oatmeal, Pasta, Bread
- **Proteins**: Chicken, Salmon, Eggs, Yogurt, Legumes
- **Nuts & Seeds**: Almonds, Walnuts, Chia Seeds
- **Dairy**: Milk, Cheese, Greek Yogurt

Each food item includes:
- Serving size
- Calories
- Carbohydrates (g)
- Protein (g)
- Fat (g)
- Glycemic Index rating

## Future Enhancements

- [ ] Export data to CSV/PDF
- [ ] Barcode scanning for foods
- [ ] Integration with fitness trackers
- [ ] Medication tracking
- [ ] A1C estimation
- [ ] Recipe suggestions
- [ ] Shopping list generator
- [ ] Social features (share with healthcare provider)
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Insulin dosage calculator
- [ ] Food photo recognition

## Contributing

This is a demonstration project showcasing modern web development practices for health and nutrition management.

## License

© 2025 DiaBites. All rights reserved.

## Support

For questions or support, please visit the application's help section.

---

**Disclaimer**: DiaBites is designed for educational and informational purposes. Always consult with healthcare professionals for medical advice. This tool does not replace professional medical guidance.
