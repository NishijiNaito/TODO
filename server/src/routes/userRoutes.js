
const user = require("../model/user")
const UserManageService = require("../service/UserManageService")
const bcrypt = require('bcrypt');
const joi = require('joi');

const userService = new UserManageService(user)

module.exports = (app, options) => {
    app.get("/status", (req, res) => {
        res.status(200).send("API is running")
    })
    app.post("/user/register", async (req, res) => {
        let { body } = req;

        const schema = joi.object({
            username: joi.string().min(3).max(30).required(),
            email: joi.string().email().required(),
            password: joi.string().min(6).required()
        });
        const { error } = schema.validate(body);
        if (error) {
            return res.status(400).send({ error: error.details[0].message });
        }


        body.password = bcrypt.hashSync(body.password, 10);
        try {
            const newUser = await userService.createUser(body)
            res.status(201).send(newUser)
        } catch (error) {
            res.status(400).send({ error: error.message })
        }
    })
    app.post("/user/login", async (req, res) => {
        const { username, password } = req.body;
        try {
            const user = await userService.verifyUserCredentials(username, password);


            if (user) {
                const token = await userService.jwtSignUser(user);
                res.status(200).send({ message: "Login successful", user, token });
            } else {
                res.status(401).send({ error: "Invalid username or password" });
            }
        } catch (error) {
            res.status(500).send({ error: error.message });
        }
    })

    app.get("/users", { preHandler: [app.verifyToken] }, async (req, res) => {
        return res.send(req.user)

    })

}