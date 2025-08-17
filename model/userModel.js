
const mongoose = require("mongoose")
const Joi = require("joi")

const UsersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 4,
    maxlength: 20,
    lowercase: true,
    trim: true,
  },

  username: {
    type: String,
    required: true,
    minlength: 6,
    maxlength: 20,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    minlength: 15,
    maxlength: 255,
    lowercase: true,
    trim: true,
  },
});


const validateFunction = (userBody) => {
  const schema = Joi.object({
    name: Joi.string().min(4).required().max(20),
    username: Joi.string().min(6).required().max(20),
    email: Joi.string().required().email().min(15).max(255)
  });

  return schema.validate(userBody);
};


const Users = mongoose.model("userFile", UsersSchema)

module.exports = {Users, validateFunction}
