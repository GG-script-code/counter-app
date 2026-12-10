# Counter App — JavaScript Project

A simple web application that lets users increase, decrease, or reset a counter. The interface is created dynamically with JavaScript.

![Screenshot of the Counter App](img/screenshot.png)

## Live Demo

Try the [live demo](https://gg-script-code.github.io/counter-app/).

## Description

The counter starts at `0` or restores its last valid saved value. The **+** and **−** buttons change the value by one, and **Reset** returns it to `0`. The value is a non-negative safe integer and is saved in `localStorage` when available. Invalid saved data or unavailable storage does not prevent the counter from working.

The interface, including its title, value display, and buttons, is created dynamically with `document.createElement()` and `append()`. The `index.html` file provides the page skeleton and loads the scripts.

## Features

- **Increment / Decrement**: Change the counter using the buttons, with a brief visual response. Decrementing at zero gives a subtle limit response.
- **Reset**: Return the counter to `0` and save the value when storage is available.
- **Limits**: The value cannot go below `0` or above `Number.MAX_SAFE_INTEGER`.
- **Persistence**: Valid counter values are restored from `localStorage` after reload.
- **Themes**: Dark is the default. The accessible theme button switches between dark and light and remembers the choice when storage is available.
- **Accessibility**: Buttons have accessible names, the theme button exposes its state, and the value uses `aria-live`. Motion is reduced when the system preference requests it.
- **Responsive layout**: The card adapts to narrow screens and buttons show a visible keyboard focus state.

## Technologies Used

- **HTML5**: Minimal page skeleton with the `#app` container.
- **CSS3**: Responsive layout, styling, and focus states.
- **JavaScript (ES6+)**: Dynamic DOM creation, event handling, counter logic, and the Web Storage API.

No libraries or frameworks are used.

## Project Structure

```text
counter-app/
├── index.html          # Page skeleton and script loading
├── css/
│   └── style.css       # Responsive layout and visual styles
├── js/
│   ├── counter.js      # Counter state, operations, and persistence
│   ├── ui.js           # Dynamic interface and button events
│   └── main.js         # Application initialization
├── img/
│   ├── favicon.ico     # Browser tab icon
│   └── screenshot.png  # App screenshot for the README
└── README.md
```

## How to Run Locally

Run the project through a local web server to use `localStorage` reliably. From the project folder, start Python's built-in server:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000> in a browser. Keep the server running while using the counter. Opening `index.html` directly with `file://` does not guarantee `localStorage` behavior; if storage is unavailable or a read/write fails, the counter continues in memory. Persistence across reloads is available when the browser permits storage for the local server origin.

The project source is also available on [GitHub](https://github.com/GG-script-code/counter-app).
