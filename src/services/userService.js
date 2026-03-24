import { pool } from "../db.js";
import res from "express/lib/response.js";
import {response} from "express";

export const getAllUsers = async (req, res) => {
    try {
        const users = await pool.query('SELECT * FROM usuarios');
        res.status(200).json(users.rows);
    }catch (error) {
        res.status(500).json({message: error.message})
        console.log(error);
    }
};

export const getUserByEmail = async (req, res) => {
    const { email } = req.params;
    try {
        const user = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        res.status(200).json(user.rows[0]);
    }catch (error) {
        res.status(500).json({message: error.message})
        console.log(error);
    }
};

export const getAllByNombre = async (nombre) => {
    const busqueda = `%${nombre}%`;
    const users = await pool.query('SELECT * FROM usuarios WHERE nombre LIKE $1', [busqueda]);
    return users.rows;
};

export const createUser = async (nombre, documento, carnet, email, contrasena, ) => {
    try {
        const query = `INSERT INTO usuarios (nombre, documento, carnet, email, contrasena, bloqueado, ultimo_login, activo) VALUES ($1, $2, $3, $4, $5, 'N', null, 'S')`;
        const result = await pool.query(query, [nombre, documento, carnet, email, contrasena]);
        return result.rows[0];
    }catch (error) {
        console.error('Error al crear el usuario:', error);
        throw new Error('Error al crear el usuario');
    }
};

export const updateUser = async (usuario) => {
    const query = `UPDATE usuarios SET nombre = $1, documento = $2, carnet = $3, email = $4, contrasena = $5 WHERE id_usuario = $6 RETURNING *;`;

    try {
        const result = await pool.query(query, usuario);

        if (result.rowCount === 0) {
            console.log('Usuario no encontrado');
            return result.status(404).json({ message: 'Usuario no encontrado' });
        }

        return result.rows[0];
    }catch (error) {
        console.error('Error al actualizar el usuario:', error);
        res.status(500).json({ message: 'Error al actualizar el usuario' });
    }
}

export const deleteUser = async (id) => {
    try {
        const usuarioEliminar = await pool.query('select * from usuarios where id_usuario = $1', [id]);

        if (usuarioEliminar.rowCount === 0) {
            throw new Error('Usuario no encontrado');
        }

        const result = await pool.query('DELETE FROM usuarios WHERE id_usuario = $1', [id]);

        return { message: 'Usuario eliminado correctamente', usuario: usuarioEliminar.rows[0] };
    }catch (error) {
        console.error('Error al eliminar el usuario:', error);
        return { error: error.message };
    }
};