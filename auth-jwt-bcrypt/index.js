const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

require("dotenv").config();

const secret = process.env.JWT_SECRET;


const  user = {
    id: 1,
    username: "mouhemed"
};

const token = jwt.sign(user, secret);
console.log("JWT :", token);
jwt.verify(token, secret, (err, decoded) => {
    if (err) {
        console.log("Token invalide");
    } else {
        console.log("Token valide");
        console.log("Données :", decoded);
    }
});

const password = "123456";
bcrypt.hash(password, 10, (err, hash) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Hash :", hash);

    bcrypt.compare(password, hash, (err, result) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Password correct :", result);
});
});