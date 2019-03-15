const fs = require('fs')
// const abiDecoder = require('abi-decoder'); // NodeJS
readFiles(__dirname + '/../build/contracts/')
// logger.log(__dirname)

/* EVENT HASH MAP */
var hash_map = {
  /* 
    name:{
      hash:'',
      inputs:[{indexed:'bool', name:'str', type:'uint256'}]
      THIS IS JUST AN EXAMPLE
  }
  */
}

module.exports = {
  hash_map, parse_logs, 
  parse_raw_logs, 
  parse_new_campaign_details, 
  parse_token_purchase, 
  _get_event_data_from_logs,
  check_for_logs_event,
}




function parse_token_purchase(logs) {
  var { purchaser, beneficiary, value, amount, refund_amount } = _get_event_data_from_logs(logs, "TokensPurchased")
  value = value.toString()
  amount = amount.toString()
  refund_amount = refund_amount.toString()
  logger.log({purchaser, beneficiary, value, amount, refund_amount})
}

function parse_new_campaign_details(logs) {
  //find the log with Campaign_Deployed event
  // logger.log(`logs length is ${logs.length}`)
  // logger.log(logs)
  let Campaign_Deployed_index = logs.findIndex(detail => detail.event == 'Campaign_Deployed')
  if (Campaign_Deployed_index < 0) throw "Didnt find the Campaign_Deployed event"
  let data = logs[Campaign_Deployed_index].args
  // let {campaign_address, token_address, wallet_address} = data
  return data
}

function parse_logs(receipt){
  let logs = receipt.logs
  if(!logs.length)logger.log(`Empty logs?`.red)
  logs.map(log =>{
    
    logger.log(`${log.event}`.magenta)
    Object.keys(log.args).forEach(arg=> parse_args(arg, log.args))
    // logger.log(log.args)
  })
}

function parse_args(arg, obj){
  if(Number.isNaN(parseInt(arg))){
    logger.log(`${arg} =  ${obj[arg]}`)
  }
}

function check_for_logs_event(logs, event_to_find){
logger.log(logs)
  logs.forEach(log => {
        logger.log(log)
        if(event_to_find == log.event){
          return log
        }
  
  
  })
  
}

function _get_event_data_from_logs(logs, event_name) {
  // logger.log(logs.length)
  logger.log(`${event_name}`.magenta)
  let event_index = logs.findIndex(detail => detail.event == event_name)
  // logger.log(event_index)
  if (event_index < 0) throw `Didnt find the ${event_name} event`
  let data = logs[event_index].args
  // logger.log(data)
  // let {campaign_address, token_address, wallet_address} = data
  return data

}



function parse_raw_logs(RawLogs) {
  if(RawLogs.receipt.rawLogs) {
    RawLogs = RawLogs.receipt.rawLogs
  }
  if(!RawLogs.length){
    logger.log(`NO LOGS??`.red)
    logger.log(RawLogs)
  }
  // logger.log(RawLogs)
  RawLogs.forEach(log => {
    // logger.log(log)
    let topics = log.topics
    let func = topics[0]//first item in topics is the hashed function signature
    // logger.log(func)
    //find func in hash map
    for (let event in hash_map) {
      // logger.log(event)
      // logger.log(hash_map[event].hash)
      if (hash_map[event].hash == func) {
        logger.log('----------------- Event Parser ---------------'.yellow)
        logger.log({ event })
        // logger.log(log)
        if (topics.length <= 1) return
        topics.shift()//skip the first topic to get input data
        let indexed_data = hash_map[event].inputs.filter(input => input.indexed == true)
        logger.log(indexed_data)
        let input_data = topics.map((input_data) => { return input_data })
        input_data.forEach((data, i) => {
          // logger.log(data)
          /* need to check for index */

          let type = indexed_data[i].type
          let name = indexed_data[i].name
          // logger.log(type)
          // logger.log(name)
          if (type == "address") logger.log(`${name} = 0x${data.slice(26)}`)
          else if (type == "string") logger.log(`${name} = ${web3.utils.toAscii(data)}`)
          else if (type == "uint256") logger.log(`${name} = ${parseInt(data)}`)
          else if (type == "bytes32") logger.log(`${name} = ${web3.utils.toAscii(data)}`)
          else logger.log(`${name} of type ${type} val = ${data}`)


        });
        logger.log('                 end                 '.blue)
      }
    }
  });
}


function parse(abi) {
  // logger.log(abi)
  let events = abi.filter((i) => {
    return (i.type == "event");
  })
  events.forEach(event => {
    // logger.log(event)

    // if(hash_map[event.name])throw 'Already seen this event ' + event.name
    hash_map[event.name] = {}
    hash_map[event.name].inputs = []


    // logger.log(event.inputs)
    let inputs = event.inputs
    let s = `${event.name}(`//createing the string forms on function name, and parmeter types
    for (let i = 0; i < inputs.length; i++) {
      // logger.log(inputs[i])
      let { indexed, name, type } = inputs[i]
      hash_map[event.name].inputs.push({ indexed, name, type })//track the inputs, why?
      s += `${inputs[i].type}`//comma seperated parameter types, ofcourse this could be done any ways, but this one works
      if (i !== inputs.length - 1) s += `,`
    }
    s += `)`//finshed function signature string
    // logger.log(s)
    hash_map[event.name].hash = web3.utils.sha3(s)//save hased signature

  });
}

function onFileContent(filename, content) {
  // logger.log({filename})
  let abi = JSON.parse(content).abi
  // logger.log(abi.length)
  parse(abi)

}

function onError(err) {
  // logger.log(err)
}


function readFiles(dirname) {
  // logger.log('READ '+dirname)
  fs.readdir(dirname, function (err, filenames) {
    if (err) {
      onError(err);
      return;
    }
    filenames.forEach(function (filename) {
      fs.readFile(dirname + filename, 'utf-8', function (err, content) {
        if (err) {
          onError(err);
          return;
        }
        onFileContent(filename, content);
      });
    });
  });
}




