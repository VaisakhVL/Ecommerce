const user = require('../Models/userschema');

const saveUser = async (req, res) => {
    try {
        const emailCheck = await user.findOne({
            EmailAddress: req.body.email
        });
        

        if (!emailCheck) {
            const a = new user({
                FullName: req.body.name,
                EmailAddress: req.body.email,
                PhoneNumber: req.body.phone,
                Address: req.body.address,
                Password: req.body.password
            });
            const user1 = await a.save();
            res.json({
                status: 200,
                message: 'data saved successfully'
            });

        } else {
            res.json({
                status: 404,
                message: "Email allready exist"
            });

        }


    } catch (err) {
        console.error('you have enterted some wrong values', err);
        res.status(500).json({
            message: 'you have enterted some wrong values'
        });
    }
};


const findUser1 = async (req, res) => {
    try {
        const user2 = await user.find({});

        res.json({
            status: 200,
            data: user2,
            message: 'User fetched successfully'
        });
    } catch (err) {
        console.error('Error finding users', err);
        res.json({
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
            res.json({
                status: 404,
                message: 'user not found'
            });
        }
        if (users.Password == password) {
            res.status(200).json({
                data: users,
                message: 'Login successfull'
            });
        } else {
            res.json({
                status: 401,
                message: 'invalid Password'
            });
        }

    } catch (err) {
        console.error('Error finding user', err);
        res.status(500).json({
            message: 'Error finding user'
        });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const user2 = await user.findByIdAndUpdate({ '_id': id }, updatedData,
            { new: true }
        );
        if (!user2) {
            res.json({
                status: 404,
                message: "user not found"
            });
        }
        res.json({
            status: 200,
            message: "user updated successfully",
            data: user2
        });
    } catch (err) {
        console.err('Error updating user', err);
        res.json({
            status: 500,
            message: 'Error updating user',
            error: err.message
        });
    }
};

const findId = async (req, res) => {
    try {
        const { id } = req.params;
        const user3 = await user.findById({ "_id": id })

        if (!user) {
            return res.json({
                status: 404,
                message: 'User not found'
            });
        }
        res.json({
            status: 200,
            message: 'Find successfully',
            data: user3
        });
    } catch (err) {
        console.error('error finding ID', err);
        res.json({
            status: 500,
            message: 'Error finding ID',
            error: err.message
        });
    }
};




module.exports = { saveUser, findUser, findUser1, updateUser, findId }