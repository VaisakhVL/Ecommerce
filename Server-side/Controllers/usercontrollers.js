const user = require('../Models/userschema');

const saveUser = async (req, res) => {
    try {
        const email = req.body.email || req.body.EmailAddress;
        const name = req.body.name || req.body.FullName;
        const phone = req.body.phone || req.body.PhoneNumber;
        const address = req.body.address || req.body.Address;
        const password = req.body.password || req.body.Password;

        if (!email) {
            return res.json({
                status: 400,
                message: 'Email is required'
            });
        }

        const emailCheck = await user.findOne({
            EmailAddress: email
        });

        if (!emailCheck) {
            const a = new user({
                FullName: name,
                EmailAddress: email,
                PhoneNumber: phone,
                Address: address,
                Password: password
            });
            const user1 = await a.save();
            return res.json({
                status: 200,
                message: 'data saved successfully',
                data: user1
            });
        } else {
            return res.json({
                status: 404,
                message: "Email allready exist"
            });
        }
    } catch (err) {
        console.error('you have entered some wrong values', err);
        return res.status(500).json({
            status: 500,
            message: 'you have entered some wrong values',
            error: err.message
        });
    }
};

const findUser1 = async (req, res) => {
    try {
        const user2 = await user.find({});

        return res.json({
            status: 200,
            data: user2 || [],
            message: 'User fetched successfully'
        });
    } catch (err) {
        console.error('Error finding users', err);
        return res.status(500).json({
            status: 500,
            message: 'Error finding users',
            error: err.message
        });
    }
};

const findUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const users = await user.findOne({
            EmailAddress: email,
        });

        if (!users) {
            return res.status(404).json({
                status: 404,
                message: 'user not found'
            });
        }

        if (users.Password === password) {
            return res.status(200).json({
                status: 200,
                data: users,
                message: 'Login successfull'
            });
        } else {
            return res.status(401).json({
                status: 401,
                message: 'invalid Password'
            });
        }
    } catch (err) {
        console.error('Error finding user', err);
        return res.status(500).json({
            status: 500,
            message: 'Error finding user',
            error: err.message
        });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const user2 = await user.findByIdAndUpdate(
            id,
            updatedData,
            { new: true }
        );
        if (!user2) {
            return res.status(404).json({
                status: 404,
                message: "user not found"
            });
        }
        return res.json({
            status: 200,
            message: "user updated successfully",
            data: user2
        });
    } catch (err) {
        console.error('Error updating user', err);
        return res.status(500).json({
            status: 500,
            message: 'Error updating user',
            error: err.message
        });
    }
};

const findId = async (req, res) => {
    try {
        const { id } = req.params;
        const user3 = await user.findById(id);

        if (!user3) {
            return res.status(404).json({
                status: 404,
                message: 'User not found'
            });
        }
        return res.json({
            status: 200,
            message: 'Find successfully',
            data: user3
        });
    } catch (err) {
        console.error('error finding ID', err);
        return res.status(500).json({
            status: 500,
            message: 'Error finding ID',
            error: err.message
        });
    }
};

module.exports = { saveUser, findUser, findUser1, updateUser, findId };