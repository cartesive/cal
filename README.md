# @cartesive/cal

A Node.js implementation of the Unix `cal` command for displaying calendars in the terminal.

## Features

- Display calendar for current month
- Display calendar for specific month and year
- Display full year calendar
- Highlights today's date
- Monday-first week format
- Clean, minimal terminal output

## Installation

```bash
npm install -g @cartesive/cal
```

## Usage

```bash
# Display current month
cal

# Display specific month (e.g., March 2024)
cal 3 2024

# Display entire year
cal 2024
```

### Examples

#### Current Month
```
$ cal
    January 2025
Mo Tu We Th Fr Sa Su
       1  2  3  4  5
 6  7  8  9 10 11 12
13 14 15 16 17 18 19
20 21 22 23 24 25 26
27 28 29 30 31
```

#### Specific Month
```
$ cal 6 2024
     June 2024
Mo Tu We Th Fr Sa Su
                1  2
 3  4  5  6  7  8  9
10 11 12 13 14 15 16
17 18 19 20 21 22 23
24 25 26 27 28 29 30
```

#### Full Year
```
$ cal 2024
                              2024

      January               February                March
Mo Tu We Th Fr Sa Su  Mo Tu We Th Fr Sa Su  Mo Tu We Th Fr Sa Su
 1  2  3  4  5  6  7            1  2  3  4               1  2  3
 8  9 10 11 12 13 14   5  6  7  8  9 10 11   4  5  6  7  8  9 10
15 16 17 18 19 20 21  12 13 14 15 16 17 18  11 12 13 14 15 16 17
22 23 24 25 26 27 28  19 20 21 22 23 24 25  18 19 20 21 22 23 24
29 30 31              26 27 28 29           25 26 27 28 29 30 31
```

## Features

- **Today Highlighting**: The current date is highlighted with reverse video when viewing the current month
- **Monday-First Format**: Weeks start on Monday, following ISO 8601 standard
- **Year Range**: Supports years from 1 to 9999
- **Clean Output**: Minimal, Unix-style formatting

## API

This package can also be used programmatically:

```javascript
#!/usr/bin/env node
const Calendar = require('@cartesive/cal');

const cal = new Calendar();
const args = process.argv.slice(2);
cal.displayCalendar(args);
```

## License

MIT

## Author

Duncan Macneil <duncan@cartesive.com>

## Contributing

Issues and pull requests are welcome at [https://github.com/cartesive/cal](https://github.com/cartesive/cal)