const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: {
      fileSize: 5 * 1024 * 1024,
      fieldSize: 2 * 1024 * 1024,
      fields: 20
    }
  });

module.exports = upload;
