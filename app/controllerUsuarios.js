const { json, where } = require('sequelize');
const Usuario = require('../models/usuario')

async function indexusuario(req, res) {
    try {
        const usuario =  await Usuario.findAll();
        res.status(200).json(usuario)
    } catch (error) {
        res.status(400).json('Error en la consulta: ', error)
    }
}

async function showUsuario(req, res) {
    try {
        const id = req.params.id;
        const usuario = await Usuario.findByPk(id)
        res.status(200).json(usuario)
    } catch (error) {
        res.status(400).json(error)
    }
}

async function postUsuario(req, res) {
    try {
        const body = req.body
        const usuario = await Usuario.create({
            nombres: body.nombres,
            apellidos: body.apellidos,
            correo: body.correo,
            contraseña: body.contraseña,
            foto: body.foto,
            nombre_usuario: body.nombre_usuario,
            estado: body.estado,
            telefono: body.telefono
        })
        res.status(200).json(usuario[0])
    } catch (error) {
        res.status(400).json(error)
    }
}

async function updateUsuario(req, res) {
    try {
        const id = req.params.id;
        const body = req.body;

        if(!id) {
            return res.status(400).json({message: 'ID NO ENVIADO'});
        }

        const usuario = await Usuario.update(
            {
                nombres: body.nombres,
                apellidos: body.apellidos,
                correo: body.correo,
                contraseña: body.contraseña,
                foto: body.foto,
                nombre_usuario: body.nombre_usuario,
                estado: body.estado,
                telefono: body.telefono
            },
            { where: { idUsuario: id } }
        );

        res.status(200).json({ message: 'Usuario actualizado'})
    }catch(err) {
        res.status(400),json(err)
    }
}

async function destroyUsuario(req, res) {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({ message: 'ID NO VALIDO' });
        }

        const [updatedRows] = await Usuario.update(
            { estado: 'Inactivo' },
            { where: { idUsuario: id } }
        );

        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.status(200).json({ message: 'Usuario inactivo' });

    } catch (error) {
        res.status(400).json({ message: 'Error en la consulta', error: error.message });
    }
}


module.exports = { indexusuario, showUsuario, postUsuario, updateUsuario, destroyUsuario }