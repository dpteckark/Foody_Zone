# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.





============================================================================
========================== Code Explainations: =============================
============================================================================

*** How CuisineFilter works ***

┌─────────────────────────────────────────────────────────┐
│ INITIAL STATE                                           │
└─────────────────────────────────────────────────────────┘

Landing.jsx:
├─ initialProducts = [Pizza, Sushi, Biryani, Pasta...]
├─ selectedCuisines = Set {} (EMPTY)
└─ filterProducts shows ALL products

CuisineFilter.jsx:
├─ cuisines = ['Italian', 'Japanese', 'Indian'...]
├─ Renders 3 checkboxes (all unchecked ☐)
└─ Waits for user to click

┌─────────────────────────────────────────────────────────┐
│ USER CLICKS "Italian" CHECKBOX                          │
└─────────────────────────────────────────────────────────┘

1. CuisineFilter detects onChange
   ↓
2. handleCheckboxChange('Italian') runs
   ↓
3. newSelected = Set {} → Set { 'Italian' }
   ↓
4. setSelectedCuisines(Set { 'Italian' })
   ↓
5. Landing.jsx receives updated selectedCuisines
   ↓
6. Landing re-renders
   ↓
7. filterProducts runs with new selectedCuisines
   filterProducts.filter(product => {
       const matchesCuisines = 
           selectedCuisines.size === 0 || 
           selectedCuisines.has(product.cuisine);
           
       Pizza: has('Italian') ✓ SHOW
       Sushi: has('Japanese') ✗ HIDE
       Biryani: has('Indian') ✗ HIDE
       Pasta: has('Italian') ✓ SHOW
   })
   ↓
8. Display shows: Pizza, Pasta

┌─────────────────────────────────────────────────────────┐
│ USER ALSO CLICKS "Japanese" CHECKBOX                    │
└─────────────────────────────────────────────────────────┘

1. CuisineFilter detects onChange
   ↓
2. handleCheckboxChange('Japanese') runs
   ↓
3. newSelected = Set { 'Italian' } → Set { 'Italian', 'Japanese' }
   ↓
4. setSelectedCuisines(Set { 'Italian', 'Japanese' })
   ↓
5. Landing re-renders
   ↓
6. filterProducts runs with new selectedCuisines
   Pizza: has('Italian') ✓ SHOW
   Sushi: has('Japanese') ✓ SHOW
   Biryani: has('Indian') ✗ HIDE
   Pasta: has('Italian') ✓ SHOW
   ↓
7. Display shows: Pizza, Sushi, Pasta

┌─────────────────────────────────────────────────────────┐
│ USER CLICKS "Italian" AGAIN (UNCHECK)                   │
└─────────────────────────────────────────────────────────┘

1. CuisineFilter detects onChange
   ↓
2. handleCheckboxChange('Italian') runs
   ↓
3. newSelected.has('Italian') = true (already selected)
   ↓
4. newSelected.delete('Italian')
   newSelected = Set { 'Italian', 'Japanese' } → Set { 'Japanese' }
   ↓
5. setSelectedCuisines(Set { 'Japanese' })
   ↓
6. Landing re-renders
   ↓
7. filterProducts runs
   Pizza: has('Italian') ✗ HIDE
   Sushi: has('Japanese') ✓ SHOW
   Biryani: has('Indian') ✗ HIDE
   Pasta: has('Italian') ✗ HIDE
   ↓
8. Display shows: Sushi only