const checkRole = (roleRequired) => {
    return (req, res, next) => {
        const userRole = req.headers['x-user-role']; 
        if (userRole === roleRequired) {
            next(); 
        } else {
            res.status(403).json({ message: 'Dilarang masuk! Role tidak sesuai.' });
        }
    };
};

module.exports = { checkRole };