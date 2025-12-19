const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
class UserManageService {
    constructor(userModel) {
        this.userModel = userModel;
    }

    async createUser(userData) {
        const user = new this.userModel(userData);
        return await user.save();
    }

    async getAllUsers() {
        return await this.userModel.find({});
    }

    async getUserById(userId) {
        return await this.userModel.findById(userId);
    }
    async getUserByUsername(username) {
        return await this.userModel.findOne({ username });
    }

    async verifyUserCredentials(username, password) {
        const user = await this.getUserByUsername(username);
        if (user && bcrypt.compareSync(password, user.password)) {
            return user;
        }
        return null;
    }
    async jwtSignUser(user) {
        const token = jwt.sign(
            { _id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        return token;
    }

    async jwtVerifyToken(token, jwt) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            return decoded;
        } catch (err) {
            return null;
        }
    }

    async updateUser(userId, updateData) {
        return await this.userModel.findByIdAndUpdate(userId, updateData, { new: true });
    }
}

module.exports = UserManageService;