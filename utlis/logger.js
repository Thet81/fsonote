// logger.js

const info = (...params) => {
	console.log(params);
}

const error = (...params) => {
	console.log();
}

module.exports = {info, error};