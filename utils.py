from data import CAR_CATALOG

MIN_BUDGET = 500000  # Minimum allowed budget

def calculate_match_score(car, preferences):
    score = 0
    user_budget = float(preferences.get('budget', 0))
    
    # Strict Budget: only consider cars within budget
    if car['price'] > user_budget:
        return 0  # skip cars over budget
    else:
        score += 40  # within budget

    # Fuel
    if car['fuel_type'].lower() == preferences.get('fuel', '').lower():
        score += 20

    # Condition
    if car['condition'].lower() == preferences.get('condition', '').lower():
        score += 10

    # Purpose
    purpose = preferences.get('purpose', '').lower()
    car_type = car['type'].lower()
    if purpose == 'daily commute':
        if car_type in ['hatchback', 'sedan'] or car['fuel_type'].lower() in ['electric', 'hybrid']:
            score += 30
        elif car_type == 'suv':
            score += 10
    elif purpose == 'family':
        if car_type in ['suv', 'sedan'] or car['max_passengers'] >= 5:
            score += 30
        elif car_type == 'hatchback':
            score += 10
    elif purpose == 'long travel':
        if car_type in ['suv', 'sedan']:
            score += 30
    elif purpose == 'off-road':
        if car_type == 'suv':
            score += 30

    return max(0, min(score, 100))

def get_recommendations(preferences, limit=4):
    user_budget = float(preferences.get('budget', 0))
    
    if user_budget < MIN_BUDGET:
        # Return empty list if budget is too low
        return []

    scored_cars = []
    for car in CAR_CATALOG:
        score = calculate_match_score(car, preferences)
        if score > 0:
            car_copy = car.copy()
            car_copy['match_score'] = score
            scored_cars.append(car_copy)

    # Sort by match score descending, then price ascending
    scored_cars.sort(key=lambda x: (-x['match_score'], x['price']))
    return scored_cars[:limit]
