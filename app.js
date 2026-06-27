document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('cooking-form');
    const generateBtn = document.getElementById('generate-btn');
    const btnText = document.querySelector('.btn-text');
    const loader = document.querySelector('.loader');
    const outputSection = document.getElementById('output-section');
    
    // Content Areas
    const mealContent = document.getElementById('meal-content');
    const groceryContent = document.getElementById('grocery-content');
    const substitutionsContent = document.getElementById('substitutions-content');
    const budgetContent = document.getElementById('budget-content');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get Form Values
        const schedule = document.getElementById('schedule').value;
        const budget = document.getElementById('budget').value;
        const preferences = document.getElementById('preferences').value;

        // UI State: Loading
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
        generateBtn.disabled = true;
        outputSection.classList.add('hidden');

        // Simulate AI API Call (Network Delay)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generate Mock AI Response based on inputs
        const plan = generateMockResponse(schedule, budget, preferences);

        // Populate Content
        renderPlan(plan);

        // UI State: Complete
        btnText.classList.remove('hidden');
        loader.classList.add('hidden');
        generateBtn.disabled = false;
        outputSection.classList.remove('hidden');
        
        // Smooth scroll to results
        setTimeout(() => {
            outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    });

    function generateMockResponse(schedule, budget, preferences) {
        // Simple logic to vary output based on schedule
        const isBusy = schedule === 'busy';
        const isLight = schedule === 'light';
        const budgetNum = parseFloat(budget);
        
        let meals = ``;
        if (isBusy) {
            meals = `
                <ul>
                    <li><strong>Breakfast:</strong> Overnight oats with chia seeds (Prep time: 0m)</li>
                    <li><strong>Lunch:</strong> Turkey & avocado wrap (Prep time: 5m)</li>
                    <li><strong>Dinner:</strong> 15-min Lemon Garlic Pasta with Spinach (Prep time: 15m)</li>
                </ul>
            `;
        } else if (isLight) {
             meals = `
                <ul>
                    <li><strong>Breakfast:</strong> Spinach & Feta Omelette with sourdough toast</li>
                    <li><strong>Lunch:</strong> Quinoa Salad with roasted chickpeas and lemon tahini dressing</li>
                    <li><strong>Dinner:</strong> Slow-roasted Herb Chicken with root vegetables</li>
                </ul>
            `;
        } else {
             meals = `
                <ul>
                    <li><strong>Breakfast:</strong> Greek yogurt with berries and honey</li>
                    <li><strong>Lunch:</strong> Leftover Chicken Salad Sandwich</li>
                    <li><strong>Dinner:</strong> One-pan Teriyaki Salmon with broccoli and rice</li>
                </ul>
            `;
        }

        let grocery = `
            <ul>
                <li>Oats / Quinoa / Rice</li>
                <li>Fresh Produce (Spinach, Berries, Broccoli)</li>
                <li>Protein source (Turkey, Eggs, or Salmon)</li>
                <li>Pantry staples (Olive oil, Garlic, Spices)</li>
            </ul>
        `;

        let substitutions = `
            <ul>
                <li>If allergic to nuts/seeds: Use sunflower seeds instead of chia.</li>
                <li>Vegan option: Swap chicken/salmon for tofu or tempeh.</li>
                <li>Gluten-Free: Ensure wraps/pasta are certified GF.</li>
            </ul>
            <p><em>Noted Preferences: ${preferences || 'None'}</em></p>
        `;

        let budgetFeasibility = ``;
        if (budgetNum < 15) {
            budgetFeasibility = `<p>⚠️ <strong>Tight Budget:</strong> $${budget} is quite low for three full meals. Focus on staples like rice, beans, and frozen vegetables. The meal plan reflects cost-effective choices.</p>`;
        } else if (budgetNum < 30) {
            budgetFeasibility = `<p>✅ <strong>On Budget:</strong> $${budget} is perfectly doable. You have room for fresh proteins and produce without overspending.</p>`;
        } else {
            budgetFeasibility = `<p>✨ <strong>Comfortable:</strong> With $${budget}, you can afford premium ingredients like fresh salmon or organic produce!</p>`;
        }

        return { meals, grocery, substitutions, budgetFeasibility };
    }

    function renderPlan(plan) {
        mealContent.innerHTML = plan.meals;
        groceryContent.innerHTML = plan.grocery;
        substitutionsContent.innerHTML = plan.substitutions;
        budgetContent.innerHTML = plan.budgetFeasibility;
    }
});
