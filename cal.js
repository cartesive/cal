#!/usr/bin/env node

/**
 * Node.js implementation of the Unix 'cal' command
 * Usage: node cal.js [month] [year]
 *        node cal.js [year]
 *        node cal.js
 */

class Calendar {
  constructor() {
    this.monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    this.dayHeaders = 'Mo Tu We Th Fr Sa Su';
    
    // ANSI color codes for highlighting
    this.HIGHLIGHT = '\x1b[7m'; // Reverse video (inverted colors)
    this.RESET = '\x1b[0m';
    
    // Get today's date for highlighting
    const now = new Date();
    this.todayYear = now.getFullYear();
    this.todayMonth = now.getMonth();
    this.todayDate = now.getDate();
  }

  getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  getFirstDayOfMonth(year, month) {
    // Adjust for Monday as first day (0 = Monday, 6 = Sunday)
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  }

  formatDay(day, year, month) {
    const dayStr = day.toString().padStart(2, ' ');
    
    // Highlight today's date
    if (year === this.todayYear && month === this.todayMonth && day === this.todayDate) {
      return this.HIGHLIGHT + dayStr + this.RESET;
    }
    
    return dayStr;
  }

  formatMonth(year, month, standalone = true) {
    const lines = [];
    const monthName = this.monthNames[month];
    const daysInMonth = this.getDaysInMonth(year, month);
    const firstDay = this.getFirstDayOfMonth(year, month);
    
    // Header
    const header = standalone ? `${monthName} ${year}` : monthName;
    const padding = Math.floor((20 - header.length) / 2);
    lines.push(' '.repeat(padding) + header);
    lines.push(this.dayHeaders);
    
    // Days grid
    let currentLine = '';
    let dayCount = 1;
    
    // Add initial padding for first week
    for (let i = 0; i < firstDay; i++) {
      currentLine += '   ';
    }
    
    // Add days
    for (let day = 1; day <= daysInMonth; day++) {
      currentLine += this.formatDay(day, year, month);
      
      if ((firstDay + day) % 7 === 0 || day === daysInMonth) {
        lines.push(currentLine);
        currentLine = '';
      } else {
        currentLine += ' ';
      }
    }
    
    // Pad to 8 lines total (header + days header + 6 weeks max)
    while (lines.length < 8) {
      lines.push('');
    }
    
    return lines;
  }

  formatYear(year) {
    const output = [];
    
    // Year header
    const yearStr = year.toString();
    const padding = Math.floor((64 - yearStr.length) / 2);
    output.push(' '.repeat(padding) + yearStr);
    output.push('');
    
    // Process months in rows of 3
    for (let row = 0; row < 4; row++) {
      const months = [];
      
      // Get the 3 months for this row
      for (let col = 0; col < 3; col++) {
        const monthIdx = row * 3 + col;
        months.push(this.formatMonth(year, monthIdx, false));
      }
      
      // Combine the 3 months side by side
      const maxLines = Math.max(...months.map(m => m.length));
      for (let line = 0; line < maxLines; line++) {
        let combinedLine = '';
        for (let col = 0; col < 3; col++) {
          const monthLine = months[col][line] || '';
          // We need to account for ANSI codes when padding
          const visibleLength = this.stripAnsi(monthLine).length;
          combinedLine += monthLine + ' '.repeat(Math.max(0, 20 - visibleLength));
          if (col < 2) combinedLine += '  ';
        }
        output.push(combinedLine.trimEnd());
      }
      
      if (row < 3) output.push('');
    }
    
    return output.join('\n');
  }

  stripAnsi(str) {
    // Remove ANSI escape codes for length calculation
    return str.replace(/\x1b\[[0-9;]*m/g, '');
  }

  formatSingleMonth(year, month) {
    return this.formatMonth(year, month, true).join('\n');
  }

  displayCalendar(args) {
    const now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth();
    
    if (args.length === 0) {
      // No arguments - show current month
      console.log(this.formatSingleMonth(year, month));
    } else if (args.length === 1) {
      // One argument - assume it's a year
      year = parseInt(args[0]);
      if (isNaN(year) || year < 1 || year > 9999) {
        console.error('cal: year must be between 1 and 9999');
        process.exit(1);
      }
      console.log(this.formatYear(year));
    } else if (args.length === 2) {
      // Two arguments - month and year
      month = parseInt(args[0]) - 1; // Convert to 0-based
      year = parseInt(args[1]);
      
      if (isNaN(month) || month < 0 || month > 11) {
        console.error('cal: month must be between 1 and 12');
        process.exit(1);
      }
      if (isNaN(year) || year < 1 || year > 9999) {
        console.error('cal: year must be between 1 and 9999');
        process.exit(1);
      }
      
      console.log(this.formatSingleMonth(year, month));
    } else {
      console.error('Usage: cal [month] [year]');
      console.error('       cal [year]');
      console.error('       cal');
      process.exit(1);
    }
  }
}

// Main execution
if (require.main === module) {
  const cal = new Calendar();
  const args = process.argv.slice(2);
  cal.displayCalendar(args);
}