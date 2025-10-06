
//middleware para manejar imagenes = multer
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    //destino en el que se va a guardar la imagen 
  destination: (req, file, cb) => {
    cb(null, "public/uploads/");
  },
  //nombre de la imagen
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });
module.exports = upload;
