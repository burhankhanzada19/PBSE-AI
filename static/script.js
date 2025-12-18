
document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('searchForm');
    const resultsSection = document.getElementById('resultsSection');
    const resultsGrid = document.getElementById('resultsGrid');
    const resetBtn = document.getElementById('resetBtn'); // Existing one in results
    const clearBtn = document.getElementById('clearBtn'); // New one in form

    // Function to clear everything
    const performReset = () => {
        searchForm.reset();
        resultsSection.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    clearBtn.addEventListener('click', performReset);


    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Gather Form Data
        // Gather Form Data
        const formData = new FormData(searchForm);
        const budget = parseFloat(formData.get('budget'));
        const fuel = formData.get('fuel');
        const condition = formData.get('condition');
        const purpose = formData.get('purpose');
        // Validation: Check for empty/unselected fields
        // isNaN(budget) handles empty input. !fuel etc handle unselected dropdowns.
        if (isNaN(budget) || !fuel || !condition || !purpose) {
            alert("Please fill in all required fields.");
            return;
        }

        // Validation: Minimum Price Check (Min: 500,000)
        // Also covers 0 input since 0 < 500,000
        if (budget < 500000) {
            alert("Car not available in this range. Minimum price is 500,000.");
            return;
        }

        const data = {
            budget: budget,
            fuel: fuel,
            condition: condition,
            purpose: purpose
        };

        // Show loading state (optional UI enhancement)
        const btn = searchForm.querySelector('.search-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Finding...';
        btn.disabled = true;

        try {
            const response = await fetch('/api/recommend', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Server error');
            }

            displayResults(result.results);

            // Scroll to results
            resultsSection.classList.remove('hidden');
            resultsSection.scrollIntoView({ behavior: 'smooth' });

        } catch (error) {
            console.error('Error:', error);
            alert('Something went wrong: ' + error.message);
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    });

    resultsGrid.addEventListener('click', (e) => {
        // You could add interactivity here, like expanding details
    });

    resetBtn.addEventListener('click', performReset);

    function displayResults(cars) {
        resultsGrid.innerHTML = '';

        if (cars.length === 0) {
            resultsGrid.innerHTML = `
                <div class="glass-panel" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <i class="fas fa-search" style="font-size: 3rem; color: var(--text-secondary); margin-bottom: 1rem;"></i>
                    <h3>No exact matches found</h3>
                    <p style="color: var(--text-secondary);">Try increasing your budget or changing filters.</p>
                </div>
            `;
            return;
        }

        cars.forEach((car, index) => {
            const delay = index * 100; // Staggered animation
            const card = document.createElement('div');
            card.className = 'car-card';
            card.style.animationDelay = `${delay}ms`;

            card.innerHTML = `
                <div class="card-image-container">
                    <img src="${car.image}" alt="${car.make} ${car.model}" class="card-image">
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <h3>${car.make} ${car.model}</h3>
                        <div class="match-score">${car.match_score}% MATCH</div>
                    </div>
                    <div class="price">PKR ${car.price.toLocaleString()}</div>
                    <div class="specs-grid">
                        <span class="spec-item"><i class="fas fa-tag"></i> ${car.condition}</span>
                        <span class="spec-item"><i class="fas fa-car-side"></i> ${car.type}</span>
                        <span class="spec-item"><i class="fas fa-gas-pump"></i> ${car.fuel_type}</span>
                        <span class="spec-item"><i class="fas fa-users"></i> ${car.max_passengers} Seats</span>
                    </div>
                    <p class="description">${car.description}</p>
                </div>
            `;
            resultsGrid.appendChild(card);
        });
    }
});
