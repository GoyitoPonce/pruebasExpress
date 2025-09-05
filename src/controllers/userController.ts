import { Request, Response } from "express";
import { User } from "../entities/User";
import { AppDataSource } from "../index";
import { UserService } from "../services/userService";

export const getUsers = async (_req: Request, res: Response) => {
    const users = await AppDataSource.getRepository(User).find();
    res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
 try {
    const { name, email, age } = req.body;
    // ✅ Validaciones
      const errors = UserService.validateUserInput(name, email, age);
      if (errors.length > 0) {
        return res.status(400).json({ errors });
      }
    
        const repo = AppDataSource.getRepository(User);
        const user = repo.create(req.body);
        await repo.save(user);
        res.status(201).json(user);
    } catch (error: any) {
        return res.status(401).json({
        message: "Error al crear usuario",
        error: error.message || error,
     });
  }
};

export const updateUser = async (req: Request, res: Response) => {
    const repo = AppDataSource.getRepository(User);
    const user = await repo.findOneBy({ id: parseInt(req.params.id) });
    if (!user) return res.status(404).json({ message: "User not found" });
    repo.merge(user, req.body);
    await repo.save(user);
    res.json(user);
};

export const deleteUser = async (req: Request, res: Response) => {
    const repo = AppDataSource.getRepository(User);
    const result = await repo.delete(req.params.id);
    res.json(result);
};
