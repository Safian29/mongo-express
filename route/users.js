const express = require("express");
const route = express.Router();
const {Users, validateFunction} = require("../model/userModel")

route.get("/", async(req, res) => {

  const result = await Users.find()
  console.log(result)
  res.status(200).send(result);
});

route.get("/query", async(req, res) => {
  const { usernameOfUser } = req.query;

  const findUsernameOfUsers = await Users.findOne({ username: usernameOfUser });

  if (!findUsernameOfUsers) {
    return res.status(404).send("User not found, try again");
  } else {
    return res.status(200).send(findUsernameOfUsers);
  }
});

route.get("/:id", async(req, res) => {
  const query = req.params.id;

  const findUsersById = await Users.findOne({ _id: query });

  if (!findUsersById) {
    return res.status(404).send("user not found");
  } else {
    return res.status(200).send(findUsersById);
  }
});

//  POST
route.post("/", async(req, res) => {
  const {error} = validateFunction(req.body);


  if (error) {
    res.status(400).send(error.details[0].message);
  }
    const result = new Users({
      name: req.body.name,
      username: req.body.username,
      email: req.body.email
    })

    const result2 = await result.save()
    res.status(200).send(result2);
  }
);

//  UPDATE
route.put("/:id", async(req, res) => {

  const query = req.params.id;
  const result = await Users.findById(query);

  if (!result) {
    res.status(404).send("Page not found");
  } else {
    const { error } = validateFunction(req.body);

    error ? res.status(400).send(error.details[0].message) : null;

    result.set({
      name: req.body.name,
      username: req.body.username,
      email: req.body.email
    })

    const result2 = await result.save()
    res.status(200).send(result2);
  }
});

//  DELETE
route.delete("/:id", async(req, res) => {

  const query = req.params.id;
  const result = await Users.deleteOne({_id: query})

  if (!result) {
    res.status(404).send("Page not found");
  } else {
    res.send(result);
  }
});

module.exports = route;
