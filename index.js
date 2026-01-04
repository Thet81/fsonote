
const app = require("./app");
const config = require("./utlis/config");
const logger = require("./utlis/logger")
app.listen(config.PORT,()=> {
  logger.info("App is running on ", config.PORT)
})  