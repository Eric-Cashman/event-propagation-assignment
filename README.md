# Event Propagation Assignment

A React app demonstrating event propagation (bubbling) and 
how to stop it using `e.stopPropagation()`.

## Author
Eric Cashman
AD311

## How to Run

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:5173` in your browser

## How It Works

- Clicking the **outer container** triggers only the outer handler
- Clicking the **inner button** triggers only the inner handler
- `e.stopPropagation()` prevents the inner click from bubbling up to the outer container