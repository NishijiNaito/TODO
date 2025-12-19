const { default: fastifyCors } = require('@fastify/cors');

module.exports = (app) => {
    app.register(fastifyCors, {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
    });

    app.register(require('../middleware/auth'));

    app.register(require('../routes/userRoutes'))
    app.register(require('../routes/taskRoutes'))
}