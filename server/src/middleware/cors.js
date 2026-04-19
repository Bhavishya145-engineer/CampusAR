const cors = require('cors');

const corsOptions = {
  origin: '*', // Allow all origins as requested
  optionsSuccessStatus: 200
};

module.exports = cors(corsOptions);
