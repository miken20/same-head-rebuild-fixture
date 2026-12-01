'use strict';

function trayCount(itemCount) {
  return Math.ceil(itemCount / 8);
}

module.exports = { trayCount };
