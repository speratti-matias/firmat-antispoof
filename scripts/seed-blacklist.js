const { addNumber } = require('../backend/models/blacklist_sqlite');

addNumber('+543464123456', 'known spoof', 'seed');
addNumber('+543464999999', 'known spoof', 'seed');
console.log('Seeded blacklist example numbers into sqlite database');
