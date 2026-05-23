const mongoose = require('mongoose')

const mongoPath = process.env.MONGODB_URI

module.exports = async () => {
	try {
		await mongoose.connect(mongoPath)

		console.log('MongoDB connection successful.')
	} catch (error) {
		console.error('MongoDB connection failed:', error.message)

		process.exit(1)
	}
}
