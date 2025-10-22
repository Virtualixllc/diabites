// ===== DiaBites Application =====
// Modern SaaS Nutrition & Diabetes Management Platform

// ===== Food Database with Nutritional Information =====
const FOOD_DATABASE = [
    // Fruits (mostly low to medium GI)
    { name: 'Apple', serving: '1 medium (182g)', calories: 95, carbs: 25, protein: 0.5, fat: 0.3, gi: 'low', giValue: 36 },
    { name: 'Banana', serving: '1 medium (118g)', calories: 105, carbs: 27, protein: 1.3, fat: 0.4, gi: 'medium', giValue: 51 },
    { name: 'Orange', serving: '1 medium (131g)', calories: 62, carbs: 15, protein: 1.2, fat: 0.2, gi: 'low', giValue: 43 },
    { name: 'Strawberries', serving: '1 cup (152g)', calories: 49, carbs: 12, protein: 1, fat: 0.5, gi: 'low', giValue: 41 },
    { name: 'Blueberries', serving: '1 cup (148g)', calories: 84, carbs: 21, protein: 1.1, fat: 0.5, gi: 'low', giValue: 53 },
    { name: 'Grapes', serving: '1 cup (151g)', calories: 104, carbs: 27, protein: 1.1, fat: 0.2, gi: 'medium', giValue: 59 },
    { name: 'Watermelon', serving: '1 cup diced (152g)', calories: 46, carbs: 12, protein: 0.9, fat: 0.2, gi: 'high', giValue: 76 },
    { name: 'Avocado', serving: '1/2 fruit (100g)', calories: 160, carbs: 9, protein: 2, fat: 15, gi: 'low', giValue: 15 },
    { name: 'Pear', serving: '1 medium (178g)', calories: 101, carbs: 27, protein: 0.6, fat: 0.2, gi: 'low', giValue: 38 },

    // Vegetables (mostly low GI)
    { name: 'Broccoli', serving: '1 cup chopped (91g)', calories: 31, carbs: 6, protein: 2.6, fat: 0.3, gi: 'low', giValue: 15 },
    { name: 'Spinach', serving: '1 cup raw (30g)', calories: 7, carbs: 1, protein: 0.9, fat: 0.1, gi: 'low', giValue: 15 },
    { name: 'Carrot', serving: '1 medium (61g)', calories: 25, carbs: 6, protein: 0.6, fat: 0.1, gi: 'low', giValue: 39 },
    { name: 'Sweet Potato', serving: '1 medium (114g)', calories: 103, carbs: 24, protein: 2.3, fat: 0.2, gi: 'medium', giValue: 63 },
    { name: 'Cauliflower', serving: '1 cup chopped (107g)', calories: 27, carbs: 5, protein: 2.1, fat: 0.3, gi: 'low', giValue: 15 },
    { name: 'Bell Pepper', serving: '1 medium (119g)', calories: 25, carbs: 6, protein: 1, fat: 0.2, gi: 'low', giValue: 15 },
    { name: 'Tomato', serving: '1 medium (123g)', calories: 22, carbs: 5, protein: 1.1, fat: 0.2, gi: 'low', giValue: 38 },
    { name: 'Cucumber', serving: '1 cup sliced (119g)', calories: 16, carbs: 4, protein: 0.8, fat: 0.1, gi: 'low', giValue: 15 },

    // Grains & Starches
    { name: 'Brown Rice', serving: '1 cup cooked (195g)', calories: 216, carbs: 45, protein: 5, fat: 1.8, gi: 'medium', giValue: 68 },
    { name: 'White Rice', serving: '1 cup cooked (158g)', calories: 205, carbs: 45, protein: 4.3, fat: 0.4, gi: 'high', giValue: 73 },
    { name: 'Quinoa', serving: '1 cup cooked (185g)', calories: 222, carbs: 39, protein: 8, fat: 3.6, gi: 'medium', giValue: 53 },
    { name: 'Oatmeal', serving: '1 cup cooked (234g)', calories: 154, carbs: 27, protein: 6, fat: 3, gi: 'medium', giValue: 55 },
    { name: 'Whole Wheat Bread', serving: '1 slice (28g)', calories: 81, carbs: 14, protein: 4, fat: 1.1, gi: 'medium', giValue: 74 },
    { name: 'White Bread', serving: '1 slice (25g)', calories: 67, carbs: 13, protein: 2, fat: 0.8, gi: 'high', giValue: 75 },
    { name: 'Pasta (whole wheat)', serving: '1 cup cooked (140g)', calories: 174, carbs: 37, protein: 7.5, fat: 0.8, gi: 'low', giValue: 48 },
    { name: 'White Pasta', serving: '1 cup cooked (140g)', calories: 220, carbs: 43, protein: 8, fat: 1.3, gi: 'medium', giValue: 58 },

    // Proteins
    { name: 'Chicken Breast', serving: '100g cooked', calories: 165, carbs: 0, protein: 31, fat: 3.6, gi: 'low', giValue: 0 },
    { name: 'Salmon', serving: '100g cooked', calories: 206, carbs: 0, protein: 22, fat: 13, gi: 'low', giValue: 0 },
    { name: 'Eggs', serving: '2 large', calories: 143, carbs: 1, protein: 13, fat: 10, gi: 'low', giValue: 0 },
    { name: 'Greek Yogurt', serving: '1 cup (200g)', calories: 100, carbs: 6, protein: 17, fat: 0.7, gi: 'low', giValue: 11 },
    { name: 'Cottage Cheese', serving: '1 cup (226g)', calories: 163, carbs: 6, protein: 28, fat: 2.3, gi: 'low', giValue: 10 },
    { name: 'Tofu', serving: '100g', calories: 76, carbs: 2, protein: 8, fat: 4.8, gi: 'low', giValue: 15 },
    { name: 'Black Beans', serving: '1 cup cooked (172g)', calories: 227, carbs: 41, protein: 15, fat: 0.9, gi: 'low', giValue: 30 },
    { name: 'Lentils', serving: '1 cup cooked (198g)', calories: 230, carbs: 40, protein: 18, fat: 0.8, gi: 'low', giValue: 32 },
    { name: 'Chickpeas', serving: '1 cup cooked (164g)', calories: 269, carbs: 45, protein: 15, fat: 4.3, gi: 'low', giValue: 28 },

    // Nuts & Seeds
    { name: 'Almonds', serving: '28g (23 nuts)', calories: 164, carbs: 6, protein: 6, fat: 14, gi: 'low', giValue: 0 },
    { name: 'Walnuts', serving: '28g (14 halves)', calories: 185, carbs: 4, protein: 4.3, fat: 18, gi: 'low', giValue: 15 },
    { name: 'Peanut Butter', serving: '2 tbsp (32g)', calories: 188, carbs: 7, protein: 8, fat: 16, gi: 'low', giValue: 14 },
    { name: 'Chia Seeds', serving: '2 tbsp (28g)', calories: 138, carbs: 12, protein: 5, fat: 9, gi: 'low', giValue: 30 },

    // Dairy
    { name: 'Milk (2%)', serving: '1 cup (244g)', calories: 122, carbs: 12, protein: 8, fat: 4.8, gi: 'low', giValue: 32 },
    { name: 'Cheddar Cheese', serving: '28g', calories: 114, carbs: 0.4, protein: 7, fat: 9, gi: 'low', giValue: 0 },

    // Snacks & Others
    { name: 'Dark Chocolate', serving: '28g (1 oz)', calories: 170, carbs: 13, protein: 2, fat: 12, gi: 'low', giValue: 23 },
    { name: 'Popcorn (air-popped)', serving: '3 cups', calories: 93, carbs: 19, protein: 3, fat: 1, gi: 'medium', giValue: 65 },
    { name: 'Hummus', serving: '100g', calories: 166, carbs: 14, protein: 8, fat: 10, gi: 'low', giValue: 6 },
];

// ===== Application State =====
const state = {
    currentTab: 'dashboard',
    userProfile: null,
    meals: [],
    glucoseReadings: [],
    selectedFoods: [],
    currentMeal: null,
    filterGI: 'all',
    searchTerm: '',
    isPremium: false,
    stats: {
        mealStreak: 0,
        rewardPoints: 0,
        lastMealDate: null
    }
};

// ===== Utility Functions =====

// Date formatting
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

function formatTime(date) {
    return new Date(date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatDateTime(date) {
    return `${formatDate(date)} at ${formatTime(date)}`;
}

// BMR Calculation using Mifflin-St Jeor Equation
function calculateBMR(weight, height, age, gender) {
    if (!weight || !height || !age || !gender) return 0;

    // Weight in kg, height in cm
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else if (gender === 'female') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    } else {
        // For 'other', use average
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 78;
    }
    return Math.round(bmr);
}

// TDEE Calculation (Total Daily Energy Expenditure)
function calculateTDEE(bmr, activityLevel) {
    const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        extra: 1.9
    };
    return Math.round(bmr * (activityMultipliers[activityLevel] || 1.2));
}

// Adjust calories based on goal
function adjustCaloriesForGoal(tdee, goal) {
    switch (goal) {
        case 'lose':
            return Math.round(tdee * 0.8); // 20% deficit
        case 'gain':
            return Math.round(tdee * 1.1); // 10% surplus
        case 'maintain':
        case 'glucose':
        default:
            return tdee;
    }
}

// Calculate recommended carbs (40-45% of calories)
function calculateRecommendedCarbs(calories) {
    return Math.round((calories * 0.45) / 4); // 4 calories per gram of carbs
}

// Calculate BMI
function calculateBMI(weight, height) {
    if (!weight || !height) return 0;
    // Weight in kg, height in cm
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
}

// Get BMI category
function getBMICategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}

// Calculate meal streak
function calculateMealStreak() {
    if (state.meals.length === 0) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let streak = 0;
    let currentDate = new Date(today);

    while (true) {
        const mealsOnDate = state.meals.filter(meal => {
            const mealDate = new Date(meal.timestamp);
            mealDate.setHours(0, 0, 0, 0);
            return mealDate.getTime() === currentDate.getTime();
        });

        if (mealsOnDate.length > 0) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

// Calculate reward points
function calculateRewardPoints() {
    let points = 0;

    // Points for each logged meal
    points += state.meals.length * 10;

    // Points for each glucose reading
    points += state.glucoseReadings.length * 5;

    // Bonus points for streak
    points += state.stats.mealStreak * 50;

    // Bonus for readings in target range
    const targetReadings = state.glucoseReadings.filter(r => r.value >= 80 && r.value <= 130);
    points += targetReadings.length * 15;

    return points;
}

// Get average glucose (last 7 days)
function getAverageGlucose(days = 7) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const recentReadings = state.glucoseReadings.filter(r =>
        new Date(r.timestamp) >= cutoffDate
    );

    if (recentReadings.length === 0) return null;

    const sum = recentReadings.reduce((acc, r) => acc + r.value, 0);
    return Math.round(sum / recentReadings.length);
}

// Get today's total carbs
function getTodayCarbs() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayMeals = state.meals.filter(meal => {
        const mealDate = new Date(meal.timestamp);
        mealDate.setHours(0, 0, 0, 0);
        return mealDate.getTime() === today.getTime();
    });

    return todayMeals.reduce((sum, meal) => sum + meal.totalCarbs, 0);
}

// Filter foods based on search and GI
function filterFoods() {
    return FOOD_DATABASE.filter(food => {
        const matchesSearch = food.name.toLowerCase().includes(state.searchTerm.toLowerCase());
        const matchesGI = state.filterGI === 'all' || food.gi === state.filterGI;
        return matchesSearch && matchesGI;
    });
}

// ===== LocalStorage Management =====

function saveToStorage() {
    localStorage.setItem('diabites_profile', JSON.stringify(state.userProfile));
    localStorage.setItem('diabites_meals', JSON.stringify(state.meals));
    localStorage.setItem('diabites_glucose', JSON.stringify(state.glucoseReadings));
    localStorage.setItem('diabites_stats', JSON.stringify(state.stats));
}

function loadFromStorage() {
    const profile = localStorage.getItem('diabites_profile');
    const meals = localStorage.getItem('diabites_meals');
    const glucose = localStorage.getItem('diabites_glucose');
    const stats = localStorage.getItem('diabites_stats');

    if (profile) state.userProfile = JSON.parse(profile);
    if (meals) state.meals = JSON.parse(meals);
    if (glucose) state.glucoseReadings = JSON.parse(glucose);
    if (stats) state.stats = JSON.parse(stats);
}

// ===== Tab Navigation =====

function switchTab(tabName) {
    state.currentTab = tabName;

    // Update tab buttons
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        }
    });

    // Update tab panels
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');

    // Refresh content based on tab
    if (tabName === 'dashboard') {
        updateDashboard();
    } else if (tabName === 'meals') {
        renderFoodDatabase();
        renderSavedMeals();
    } else if (tabName === 'track') {
        renderGlucoseReadings();
        renderGlucoseChart();
    } else if (tabName === 'profile') {
        loadProfileForm();
        updateRecommendations();
    }
}

// ===== Profile Management =====

function loadProfileForm() {
    if (!state.userProfile) return;

    document.getElementById('profileName').value = state.userProfile.name || '';
    document.getElementById('profileAge').value = state.userProfile.age || '';
    document.getElementById('profileGender').value = state.userProfile.gender || '';
    document.getElementById('profileWeight').value = state.userProfile.weight || '';
    document.getElementById('profileHeight').value = state.userProfile.height || '';
    document.getElementById('profileActivity').value = state.userProfile.activityLevel || '';
    document.getElementById('diabetesType').value = state.userProfile.diabetesType || '';
    document.getElementById('dietGoal').value = state.userProfile.goal || '';
}

function saveProfile(formData) {
    const profile = {
        name: formData.get('name'),
        age: parseInt(formData.get('age')),
        gender: formData.get('gender'),
        weight: parseFloat(formData.get('weight')),
        height: parseInt(formData.get('height')),
        activityLevel: formData.get('activityLevel'),
        diabetesType: formData.get('diabetesType'),
        goal: formData.get('goal')
    };

    // Calculate recommendations
    const bmr = calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
    const tdee = calculateTDEE(bmr, profile.activityLevel);
    const calories = adjustCaloriesForGoal(tdee, profile.goal);
    const carbs = calculateRecommendedCarbs(calories);
    const bmi = calculateBMI(profile.weight, profile.height);

    profile.recommendations = {
        bmr,
        tdee,
        calories,
        carbs,
        bmi
    };

    state.userProfile = profile;
    saveToStorage();
    updateRecommendations();
    updateDashboard();

    // Update username in welcome banner
    document.getElementById('userName').textContent = profile.name;

    // Award points for completing profile
    if (state.stats.rewardPoints === 0) {
        state.stats.rewardPoints = 100;
        saveToStorage();
    }

    return true;
}

function updateRecommendations() {
    if (!state.userProfile || !state.userProfile.recommendations) {
        document.getElementById('recCalories').textContent = 'Complete your profile';
        document.getElementById('recCarbs').textContent = 'Complete your profile';
        document.getElementById('recBMI').textContent = 'Complete your profile';
        return;
    }

    const rec = state.userProfile.recommendations;
    document.getElementById('recCalories').textContent = `${rec.calories} kcal/day`;
    document.getElementById('recCarbs').textContent = `${rec.carbs}g/day`;
    document.getElementById('recBMI').textContent = `${rec.bmi} (${getBMICategory(rec.bmi)})`;
    document.getElementById('carbGoal').textContent = rec.carbs + 'g';
}

// ===== Food Database & Meal Planning =====

function renderFoodDatabase() {
    const container = document.getElementById('foodDatabase');
    const foods = filterFoods();

    if (foods.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No foods found</p><p class="empty-subtitle">Try adjusting your search or filters</p></div>';
        return;
    }

    container.innerHTML = foods.map(food => `
        <div class="food-item" onclick="addFoodToMeal('${food.name}')">
            <div class="food-header">
                <span class="food-name">${food.name}</span>
                <span class="gi-badge ${food.gi}">${food.gi.toUpperCase()} GI</span>
            </div>
            <div class="food-serving">${food.serving}</div>
            <div class="food-nutrition">
                <div class="nutrition-item">
                    <span>Calories</span>
                    <span>${food.calories}</span>
                </div>
                <div class="nutrition-item">
                    <span>Carbs</span>
                    <span>${food.carbs}g</span>
                </div>
                <div class="nutrition-item">
                    <span>Protein</span>
                    <span>${food.protein}g</span>
                </div>
                <div class="nutrition-item">
                    <span>Fat</span>
                    <span>${food.fat}g</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderSavedMeals() {
    const container = document.getElementById('savedMealsList');

    if (state.meals.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No saved meals yet</p><p class="empty-subtitle">Create your first custom meal to see it here</p></div>';
        return;
    }

    container.innerHTML = state.meals.map((meal, index) => `
        <div class="meal-card">
            <div class="meal-card-header">
                <h4>${meal.name}</h4>
                <div class="meal-actions">
                    <button class="icon-btn" onclick="deleteMeal(${index})" title="Delete">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                            <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4L4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="meal-foods">${meal.foods.length} food items</div>
            <div class="meal-totals-small">
                <span class="total-badge">${meal.totalCalories} cal</span>
                <span class="total-badge">${meal.totalCarbs}g carbs</span>
                <span class="total-badge">${meal.totalProtein}g protein</span>
                <span class="total-badge">${meal.totalFat}g fat</span>
            </div>
        </div>
    `).join('');
}

function addFoodToMeal(foodName) {
    const food = FOOD_DATABASE.find(f => f.name === foodName);
    if (!food) return;

    state.selectedFoods.push({ ...food });
    renderSelectedFoods();
    updateMealTotals();
}

function renderSelectedFoods() {
    const container = document.getElementById('selectedFoods');

    if (state.selectedFoods.length === 0) {
        container.innerHTML = '<div class="empty-state-small"><p>No foods added yet</p><p>Search and click foods to add them</p></div>';
        return;
    }

    container.innerHTML = state.selectedFoods.map((food, index) => `
        <div class="selected-food-item">
            <span>${food.name}</span>
            <button class="remove-food" onclick="removeFoodFromMeal(${index})">&times;</button>
        </div>
    `).join('');
}

function removeFoodFromMeal(index) {
    state.selectedFoods.splice(index, 1);
    renderSelectedFoods();
    updateMealTotals();
}

function updateMealTotals() {
    const totals = state.selectedFoods.reduce((acc, food) => ({
        calories: acc.calories + food.calories,
        carbs: acc.carbs + food.carbs,
        protein: acc.protein + food.protein,
        fat: acc.fat + food.fat
    }), { calories: 0, carbs: 0, protein: 0, fat: 0 });

    document.getElementById('totalCalories').textContent = Math.round(totals.calories);
    document.getElementById('totalCarbs').textContent = Math.round(totals.carbs) + 'g';
    document.getElementById('totalProtein').textContent = Math.round(totals.protein) + 'g';
    document.getElementById('totalFat').textContent = Math.round(totals.fat) + 'g';
}

function saveMeal() {
    const mealName = document.getElementById('mealName').value.trim();

    if (!mealName) {
        alert('Please enter a meal name');
        return;
    }

    if (state.selectedFoods.length === 0) {
        alert('Please add at least one food item');
        return;
    }

    const totals = state.selectedFoods.reduce((acc, food) => ({
        calories: acc.calories + food.calories,
        carbs: acc.carbs + food.carbs,
        protein: acc.protein + food.protein,
        fat: acc.fat + food.fat
    }), { calories: 0, carbs: 0, protein: 0, fat: 0 });

    const meal = {
        name: mealName,
        foods: [...state.selectedFoods],
        totalCalories: Math.round(totals.calories),
        totalCarbs: Math.round(totals.carbs),
        totalProtein: Math.round(totals.protein),
        totalFat: Math.round(totals.fat),
        timestamp: new Date().toISOString()
    };

    state.meals.push(meal);

    // Update streak and points
    state.stats.mealStreak = calculateMealStreak();
    state.stats.rewardPoints = calculateRewardPoints();

    saveToStorage();

    // Close modal and reset
    closeModal('createMealModal');
    document.getElementById('mealName').value = '';
    state.selectedFoods = [];
    renderSelectedFoods();
    updateMealTotals();

    // Update views
    renderSavedMeals();
    updateDashboard();

    // Show success message
    alert('Meal saved successfully! +10 points');
}

function deleteMeal(index) {
    if (confirm('Are you sure you want to delete this meal?')) {
        state.meals.splice(index, 1);
        state.stats.mealStreak = calculateMealStreak();
        state.stats.rewardPoints = calculateRewardPoints();
        saveToStorage();
        renderSavedMeals();
        updateDashboard();
    }
}

// ===== Glucose Tracking =====

function addGlucoseReading(value, time, notes) {
    const reading = {
        value: parseInt(value),
        time,
        notes,
        timestamp: new Date().toISOString()
    };

    state.glucoseReadings.push(reading);
    state.stats.rewardPoints = calculateRewardPoints();
    saveToStorage();

    renderGlucoseReadings();
    renderGlucoseChart();
    updateDashboard();

    return true;
}

function renderGlucoseReadings() {
    const container = document.getElementById('allReadingsList');
    const filter = document.getElementById('readingsFilter')?.value || '7';

    let readings = [...state.glucoseReadings].reverse();

    if (filter !== 'all') {
        const days = parseInt(filter);
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        readings = readings.filter(r => new Date(r.timestamp) >= cutoffDate);
    }

    if (readings.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No glucose readings yet</p><p class="empty-subtitle">Start tracking to see your trends</p></div>';
        return;
    }

    container.innerHTML = readings.map(reading => {
        let statusClass = 'normal';
        if (reading.value < 70 || reading.value > 180) statusClass = 'danger';
        else if (reading.value < 80 || reading.value > 130) statusClass = 'warning';

        return `
            <div class="reading-item">
                <div class="reading-info">
                    <h4>${reading.time}</h4>
                    <div class="reading-time">${formatDateTime(reading.timestamp)}</div>
                    ${reading.notes ? `<div class="reading-time">${reading.notes}</div>` : ''}
                </div>
                <div class="reading-value ${statusClass}">
                    ${reading.value}<br>
                    <span style="font-size: 12px; font-weight: 500;">mg/dL</span>
                </div>
            </div>
        `;
    }).join('');
}

function renderGlucoseChart() {
    const canvas = document.getElementById('glucoseChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth;
    const height = 300;
    canvas.width = width;
    canvas.height = height;

    // Get last 7 days of readings
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentReadings = state.glucoseReadings
        .filter(r => new Date(r.timestamp) >= sevenDaysAgo)
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    if (recentReadings.length === 0) {
        ctx.fillStyle = '#757575';
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No data available', width / 2, height / 2);
        return;
    }

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Chart dimensions
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Find min and max values
    const values = recentReadings.map(r => r.value);
    const minValue = Math.min(...values, 70) - 10;
    const maxValue = Math.max(...values, 180) + 10;

    // Draw target range
    ctx.fillStyle = 'rgba(76, 175, 80, 0.1)';
    const targetMinY = padding + chartHeight - ((80 - minValue) / (maxValue - minValue)) * chartHeight;
    const targetMaxY = padding + chartHeight - ((130 - minValue) / (maxValue - minValue)) * chartHeight;
    ctx.fillRect(padding, targetMaxY, chartWidth, targetMinY - targetMaxY);

    // Draw grid lines
    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(padding + chartWidth, y);
        ctx.stroke();

        // Y-axis labels
        const value = Math.round(maxValue - ((maxValue - minValue) / 4) * i);
        ctx.fillStyle = '#757575';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(value, padding - 10, y + 4);
    }

    // Draw line chart
    ctx.strokeStyle = '#4CAF50';
    ctx.lineWidth = 3;
    ctx.beginPath();

    recentReadings.forEach((reading, index) => {
        const x = padding + (chartWidth / (recentReadings.length - 1)) * index;
        const y = padding + chartHeight - ((reading.value - minValue) / (maxValue - minValue)) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();

    // Draw data points
    recentReadings.forEach((reading, index) => {
        const x = padding + (chartWidth / (recentReadings.length - 1)) * index;
        const y = padding + chartHeight - ((reading.value - minValue) / (maxValue - minValue)) * chartHeight;

        // Determine color based on value
        let color = '#4CAF50';
        if (reading.value < 70 || reading.value > 180) color = '#EF5350';
        else if (reading.value < 80 || reading.value > 130) color = '#FFA726';

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        // White border
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// ===== Dashboard =====

function updateDashboard() {
    // Update user name
    if (state.userProfile) {
        document.getElementById('userName').textContent = state.userProfile.name;
    }

    // Update stats
    const avgGlucose = getAverageGlucose();
    document.getElementById('avgGlucose').textContent = avgGlucose ? `${avgGlucose}` : '--';

    state.stats.mealStreak = calculateMealStreak();
    document.getElementById('mealStreak').textContent = state.stats.mealStreak;

    state.stats.rewardPoints = calculateRewardPoints();
    document.getElementById('rewardPoints').textContent = state.stats.rewardPoints;

    const todayCarbs = getTodayCarbs();
    document.getElementById('todayCarbs').textContent = Math.round(todayCarbs) + 'g';

    if (state.userProfile && state.userProfile.recommendations) {
        document.getElementById('carbGoal').textContent = state.userProfile.recommendations.carbs + 'g';
    }

    // Update today's meals
    renderTodayMeals();

    // Update recent glucose readings
    renderRecentGlucoseReadings();
}

function renderTodayMeals() {
    const container = document.getElementById('todayMealsList');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayMeals = state.meals.filter(meal => {
        const mealDate = new Date(meal.timestamp);
        mealDate.setHours(0, 0, 0, 0);
        return mealDate.getTime() === today.getTime();
    });

    if (todayMeals.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No meals logged yet today</p><p class="empty-subtitle">Start tracking your nutrition</p></div>';
        return;
    }

    container.innerHTML = todayMeals.map(meal => `
        <div class="meal-summary-item">
            <div class="meal-summary-info">
                <h4>${meal.name}</h4>
                <div class="meal-summary-time">${formatTime(meal.timestamp)}</div>
            </div>
            <div class="meal-summary-carbs">${meal.totalCarbs}g</div>
        </div>
    `).join('');
}

function renderRecentGlucoseReadings() {
    const container = document.getElementById('recentGlucoseList');
    const recent = [...state.glucoseReadings].reverse().slice(0, 3);

    if (recent.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No glucose readings yet</p><p class="empty-subtitle">Track your levels to see trends</p></div>';
        return;
    }

    container.innerHTML = recent.map(reading => {
        let statusClass = 'normal';
        if (reading.value < 70 || reading.value > 180) statusClass = 'danger';
        else if (reading.value < 80 || reading.value > 130) statusClass = 'warning';

        return `
            <div class="reading-item">
                <div class="reading-info">
                    <h4>${reading.time}</h4>
                    <div class="reading-time">${formatTime(reading.timestamp)}</div>
                </div>
                <div class="reading-value ${statusClass}">
                    ${reading.value}<br>
                    <span style="font-size: 12px; font-weight: 500;">mg/dL</span>
                </div>
            </div>
        `;
    }).join('');
}

// ===== Modal Management =====

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Event Listeners =====

document.addEventListener('DOMContentLoaded', function() {
    // Load data from storage
    loadFromStorage();

    // Initialize dashboard
    updateDashboard();
    updateRecommendations();

    // Tab navigation
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchTab(tab.dataset.tab);
        });
    });

    // Profile form
    document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        if (saveProfile(formData)) {
            alert('Profile saved successfully!');
        }
    });

    // Food search
    document.getElementById('foodSearch')?.addEventListener('input', (e) => {
        state.searchTerm = e.target.value;
        renderFoodDatabase();
    });

    // Meal food search
    document.getElementById('mealFoodSearch')?.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const results = FOOD_DATABASE.filter(food =>
            food.name.toLowerCase().includes(searchTerm)
        ).slice(0, 10);

        const container = document.getElementById('mealFoodResults');
        if (searchTerm === '') {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = results.map(food => `
            <div class="food-item" onclick="addFoodToMeal('${food.name}')">
                <div class="food-header">
                    <span class="food-name">${food.name}</span>
                    <span class="gi-badge ${food.gi}">${food.gi.toUpperCase()}</span>
                </div>
                <div class="food-serving">${food.serving}</div>
            </div>
        `).join('');
    });

    // Filter pills
    document.querySelectorAll('.pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            const filter = pill.dataset.filter;
            state.filterGI = filter === 'all' ? 'all' : filter.replace('-gi', '');
            renderFoodDatabase();
        });
    });

    // Create meal button
    document.getElementById('createMealBtn')?.addEventListener('click', () => {
        openModal('createMealModal');
    });

    // Add quick meal from dashboard
    document.getElementById('addQuickMeal')?.addEventListener('click', () => {
        switchTab('meals');
        setTimeout(() => openModal('createMealModal'), 300);
    });

    // Close meal modal
    document.getElementById('closeMealModal')?.addEventListener('click', () => {
        closeModal('createMealModal');
    });

    // Save meal button
    document.getElementById('saveMealBtn')?.addEventListener('click', saveMeal);

    // Add glucose button
    document.getElementById('addGlucoseBtn')?.addEventListener('click', () => {
        openModal('addGlucoseModal');
    });

    // Add quick glucose from dashboard
    document.getElementById('addQuickGlucose')?.addEventListener('click', () => {
        openModal('addGlucoseModal');
    });

    // Close glucose modal
    document.getElementById('closeGlucoseModal')?.addEventListener('click', () => {
        closeModal('addGlucoseModal');
    });

    // Glucose form
    document.getElementById('glucoseForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = document.getElementById('glucoseValue').value;
        const time = document.getElementById('glucoseTime').value;
        const notes = document.getElementById('glucoseNotes').value;

        if (addGlucoseReading(value, time, notes)) {
            closeModal('addGlucoseModal');
            e.target.reset();
            alert('Glucose reading added! +5 points');
        }
    });

    // Readings filter
    document.getElementById('readingsFilter')?.addEventListener('change', () => {
        renderGlucoseReadings();
    });

    // Premium buttons
    document.getElementById('upgradeBtn')?.addEventListener('click', () => {
        openModal('premiumModal');
    });

    document.getElementById('upgradePremiumBtn')?.addEventListener('click', () => {
        openModal('premiumModal');
    });

    document.getElementById('closePremiumModal')?.addEventListener('click', () => {
        closeModal('premiumModal');
    });

    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // Notifications button (placeholder)
    document.getElementById('notificationsBtn')?.addEventListener('click', () => {
        alert('Notifications feature coming soon in Premium!');
    });

    // Initialize food database on meals tab
    renderFoodDatabase();
    renderSavedMeals();
});

// ===== Global Functions (for inline onclick handlers) =====
window.addFoodToMeal = addFoodToMeal;
window.removeFoodFromMeal = removeFoodFromMeal;
window.deleteMeal = deleteMeal;
window.openModal = openModal;
window.closeModal = closeModal;
