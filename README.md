# ByteBudget

ByteBudget is a small, client-side expense tracker built with vanilla HTML, CSS, and JavaScript.

## Features

- Add expenses with a description, amount, category, and date
- See the current month's total spending
- Review recent expenses and delete individual entries
- Clear all locally saved entries after confirmation
- Responsive layout for desktop and mobile
- Uses browser local storage; no backend, account, or bank connection

## Run it

Download or clone this repository and open `index.html` in a modern browser. There are no dependencies or build steps.

## Files

- `index.html` — page structure and form
- `style.css` — responsive styling
- `app.js` — expense entry, monthly total, and local persistence

## Privacy note

Entries remain in local storage in the browser where they were added. They are not uploaded to a server. Clearing browser data can remove them. The displayed monthly total uses the current month on the device.

## Contributing

Open an issue to report a bug or suggest an improvement. Pull requests are welcome; please include a brief explanation and test the change in a modern browser.

## License

MIT. See [LICENSE](LICENSE).
