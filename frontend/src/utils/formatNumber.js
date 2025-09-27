// src/utils/formatNumber.js

/**
 * Format a number into social style (K, M, B).
 * e.g. 1200 => 1.2K, 1500000 => 1.5M
 *
 * @param {number} num
 * @returns {string}
 */
export function socialNumber(num) {
    if (num === null || num === undefined || isNaN(num)) return "0";
  
    if (num >= 1_000_000_000) {
      return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
    }
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    }
    if (num >= 1_100) {
      return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    }
    return num.toString();
  }