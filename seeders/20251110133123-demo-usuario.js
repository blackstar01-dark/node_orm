'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('usuarios', [
      {
        nombres: 'Edgar',
        apellidos: 'Cruz Ochoa',
        correo: 'edgar@example.com',
        contraseña: '12345678',
        foto: 'perfil.jpg',
        nombre_usuario: 'black_star07',
        estado: 'Activo',
        telefono: '5512345678',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombres: 'María',
        apellidos: 'López Hernández',
        correo: 'maria@example.com',
        contraseña: '987654321',
        foto: 'maria.jpg',
        nombre_usuario: 'mary_dev',
        estado: 'Inactivo',
        telefono: '5545678901',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('usuarios', null, {});
  }
};
