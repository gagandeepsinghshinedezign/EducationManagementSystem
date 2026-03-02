const bcrypt = require('bcrypt');

function generateHashPassword(password){
    const saltRounds=bcrypt.genSaltSync(10);
    return bcrypt.hash(password,saltRounds);
}

function comparePassword(password,hashPassword){
    return bcrypt.compare(password,hashPassword);
}

module.exports={
    generateHashPassword,
    comparePassword
}   