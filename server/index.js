const { req } = require('pino-std-serializers')

// Require the framework and instantiate it
const app = require('fastify')({ logger: true })


require("./src/config/db")()
require('./src/config/routes')(app);

// Run the server!
app.listen({ port: 3000 }, (err) => {
  if (err) {
    app.log.error(err)
    process.exit(1)
  }
})