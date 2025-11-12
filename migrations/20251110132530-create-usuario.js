'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('usuarios', {
      idUsuario: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      nombres: {
        type: Sequelize.STRING(60),
        allowNull: false,
      },
      apellidos: {
        type: Sequelize.STRING(60),
        allowNull: false,
      },
      correo: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true,
      },
      contraseña: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      foto: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      nombre_usuario: {
        type: Sequelize.STRING(60),
        allowNull: true,
        unique: true,
      },
      estado: {
        type: Sequelize.ENUM('Activo', 'Inactivo'),
        allowNull: false,
        defaultValue: 'Activo',
      },
      telefono: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('usuarios');
  },
};
