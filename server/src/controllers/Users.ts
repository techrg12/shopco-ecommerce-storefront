import { Request, Response, NextFunction } from "express"
import Users from "../models/Users"
import createAccountValidations from "../utils/CreateAccountValidations";

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    const result = createAccountValidations(req.body);
    const { isValid, message } = result;
    try {
        const isAlreadyExist = await Users.findOne({
            email: req.body.email
        })
        if (!isValid) {
            res.status(isValid ? 201 : 400).json({
                message: message
            })
        }
        if (isAlreadyExist) {
            res.status(409).json({
                message: "User already exist"
            })
        }
        await Users.create(req.body)
        res.status(201).json({
            message: "User creted successfully`"
        })
    }
    catch (err) {
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const getUsers = async (req: Request, res: Response) => {
    try {
        const getUsers = await Users.find();
        res.status(200).send({
            data: getUsers
        })
    }
    catch (err) {
        res.status(500).send({
            message: "Internal Server Error"
        })

    }
}

export const loginUser = (req: Request, res: Response) => {
    const { email, password } = req.body
}