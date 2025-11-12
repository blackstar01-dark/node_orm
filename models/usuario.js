const {  DataTypes } = require('sequelize')
const sequelize = require('../database/config')

const Usuario =  sequelize.define('Usuario', {
    idUsuario: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombres: {
        type: DataTypes.STRING(60),
        allowNull: false,
        validate: {
            len: [4, 60],
            notEmpty: true
        }
    },
    apellidos: {
        type: DataTypes.STRING(60),
        allowNull: false,
        validate: {
            len: [4, 40]
        }
    },
    correo: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
            isEmail: true,
            len: [2, 60],
        }
    },
    contraseña: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [8, 60],
            notEmpty: true
        }
    },
    foto: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nombre_usuario: {
        type: DataTypes.STRING,
        allowNull: null,
        validate: {
            notEmpty: true,
            len: [10, 60]
        }
    },
    estado: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isIn: [['Activo', 'Inactivo']],
            notEmpty: true
        }
    },
    telefono: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [10, 10],
            notEmpty:  true
        }
    }
}, {
    tableName: 'usuarios'
})

module.exports = Usuario;