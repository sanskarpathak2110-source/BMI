// Function to calculate BMI
function calculateBMI(weight, height) {
    return weight / (height * height);
}

// Function to categorize BMI
function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return "Underweight";
    } else if (bmi <= 24.9) {
        return "Normal weight";
    } else if (bmi <= 29.9) {
        return "Overweight";
    } else {
        return "Obese";
    }
}

// Function to give suggestions based on BMI
function getSuggestions(bmi, age, activityLevel) {
    let suggestions = '';
    
    if (bmi < 18.5) {
        suggestions = `👉 You are underweight. Here are some tips to gain healthy weight:
        1. Eat calorie-dense foods like avocados, nuts, and full-fat dairy.
        2. Include protein-rich foods like lean meats, beans, and eggs.
        3. Try strength training exercises to build muscle mass if you're under 30.
        4. If you're over 30, incorporate low-impact exercises like swimming to avoid injury.`;
    } else if (bmi <= 24.9) {
        suggestions = `✅ You are in the healthy weight range! Keep it up. 
        1. Maintain a balanced diet with a mix of protein, carbs, and fats.
        2. Stay active based on your lifestyle. If you're sedentary, try to increase your physical activity. Otherwise, keep up with your current activity levels!`;
    } else if (bmi <= 29.9) {
        suggestions = `👉 You are overweight. Here are some tips to help you lose weight:
        1. Follow a calorie deficit diet and reduce processed food intake.
        2. Incorporate more vegetables, fruits, and lean proteins.
        3. Engage in regular cardio exercises like walking, running, or cycling.
        4. If you're under 40, try HIIT workouts for better fat burning.
        5. If you're over 40, opt for moderate-intensity exercise to avoid strain.`;
    } else {
        suggestions = `⚠️ You are obese. It's important to consult a healthcare provider for personalized advice.
        1. Focus on a nutrient-dense, lower-calorie diet.
        2. Include plenty of fiber from vegetables and whole grains.
        3. Regular physical activity is essential.`;
    }
    
    return suggestions;
}

// Function to handle form submission
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent form from submitting

    // Get form data
    const name = document.getElementById('name').value;
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const age = parseInt(document.getElementById('age').value);
    const activityLevel = document.getElementById('activityLevel').value;

    // Input validation
    if (height <= 0 || weight <= 0 || age <= 0 || isNaN(height) || isNaN(weight) || isNaN(age)) {
        alert("❌ Invalid input! Please provide valid height, weight, and age.");
        return;
    }

    // Calculate BMI
    const bmi = calculateBMI(weight, height);
    const category = getBMICategory(bmi);
    const suggestions = getSuggestions(bmi, age, activityLevel);

    // Display results
    document.getElementById('result').style.display = 'block';
    document.getElementById('bmiValue').textContent = bmi.toFixed(2);
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('suggestions').textContent = suggestions;
}

// Attach event listener to the form submit
document.getElementById('bmiForm').addEventListener('submit', handleFormSubmit);