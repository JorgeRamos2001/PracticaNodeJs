import { Router } from "express";
import {
    createUser,
    deleteUser,
    getAllByNombre,
    getAllUsers,
    getUserByEmail,
    updateUser
} from "../services/userService.js";

const router = Router();

router.get("/", getAllUsers);
router.get("/:email", getUserByEmail);
router.get("/nombre/:nombre", async (req, res) => {
    const { nombre } = req.params;
    try {
        const users = await getAllByNombre(nombre);
        res.status(200).json(users);
    }catch (error) {
        res.status(500).json({message: error.message})
        console.log(error);
    }
});
router.post("/",  async (req, res) => {
    try {
        const {nombre, documento, carnet, email, contrasena} = req.body;
        const newUser = await createUser(nombre, documento, carnet, email, contrasena);
        res.status(201).json(newUser);
    }catch (error) {
        res.status(500).json({message: error.message})
    }
})
router.put("/:id", async (req, res) => {
    try {
        const {nombre, documento, carnet, email, contrasena} = req.body;
        const {id} = req.params;

        const usuario = [nombre, documento, carnet, email, contrasena, id];
        const updatedUser = await updateUser(usuario);
        res.status(201).json(updatedUser);
    }catch (error) {
        console.log(error.message);
        res.status(500).json({message: error.message})
    }
})
router.delete("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const deletedUser = await deleteUser(id);
        res.status(200).json(deletedUser);
    }catch (error) {
        console.log(error.message);
        res.status(500).json({message: error.message})
    }
})

export default router;