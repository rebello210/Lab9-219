# COSC 219 — Lab 9: Trail Finder

## Reflection

- **`Promise.all` vs `Promise.allSettled`:** I would choose `Promise.all` when the page needs every single request to succeed before it can work properly, because if one fails we want to catch the error instead of showing incomplete data.
- **Most helpful Bootstrap component:** The collapsing navbar (`navbar-expand-md` with `navbar-toggler`) and the responsive grid (`row-cols-*` with `g-3`) saved me the most work because they adapt cleanly to phone and desktop screens without writing any custom CSS or media queries.

## AI-Use Declaration

I used an AI coding assistant to help check my Bootstrap markup, review how `Promise.all`, `Promise.allSettled`, and `Promise.race` behave, and verify that my code followed the lab instructions. I read, understood, and tested all the code in `index.html`, `app.js`, and `main.js`.
