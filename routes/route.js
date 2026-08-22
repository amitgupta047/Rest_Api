const express = require("express");
const {handleGetAllUser,
    handleGetUserById,
    handleUpdateById,
    handleUpdateByIdBody,
    handleDeleteById,
    handleCreateUser
} = require('../controllers/users')
const router = express.Router();




router.route('/').get(handleGetAllUser).post(handleCreateUser);


router.route('/:Id')
.get(handleGetUserById)   
.put( handleUpdateById)
.patch(handleUpdateByIdBody)
.delete(handleDeleteById)


module.exports = router;