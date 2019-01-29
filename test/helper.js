var colors = require('colors');
var logger = require('tracer').colorConsole({
  format: "{{timestamp.green}} <{{title.yellow}}> {{message.cyan}} (in {{file.red}}:{{line}})",
  dateformat: "HH:MM:ss.L"
})


module.exports =  async (promise, details='') => {
  try {
    await promise;
  } catch (err) {
    logger.log(`${details}`.yellow)
    return true;
  }
  logger.log('err, this should throw'.bgRed)
  return false
}