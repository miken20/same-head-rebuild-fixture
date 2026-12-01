'use strict';

function trayCount(itemCount, traySize = 8) {
  return Math.ceil(itemCount / traySize);
}

module.exports = { trayCount };
