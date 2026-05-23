const { verifyJWT } = require('../utils/jwt')

function authMiddleWare(req, res, next) {
	try {
		const token = req.cookies.token

		if (!token) {
			return res.status(401).json({
				message: 'Authorization token missing.',
			})
		}

		const decoded = verifyJWT(token)

		req.user = decoded

		next()
	} catch (err) {
		if (err.name === 'TokenExpiredError') {
			return res.status(401).json({
				message: 'Token expired.',
			})
		}

		return res.status(401).json({
			message: 'Invalid token provided.',
		})
	}
}

module.exports = {
	authMiddleWare,
}
