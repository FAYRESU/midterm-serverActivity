import Activity from "../models/activity.model.js";
import { Op } from "sequelize";

const activityControllers = {};

// ✅ CREATE
activityControllers.createActivity = async (req, res) => {
  try {
    const {
      name,
      description,
      type,
      level,
      team_size,
      date,
      location,
      reg_open,
      reg_close,
      contract_name,
      contract_phone,
      contract_email,
      status,
    } = req.body;

    if (!name || !description || !type || !level || !team_size || !date || !location || !reg_open || !reg_close || !contract_name || !contract_phone || !contract_email || !status) {
        res.status(400).send({ message: "Please fill in all required fields" });
        return;
    }

    await Activity.findOne({ where: { name } }).then((activities) => {
    if (activities) {
      return res
        .status(400)
        .send({ message: "Activity name is already existed" });
    }
    });

    const newActivity = await Activity.create({
      name,
      description,
      type,
      level,
      team_size,
      date,
      location,
      reg_open,
      reg_close,
      contract_name,
      contract_phone,
      contract_email,
      status,
    });

    res
      .status(201)
      .json({ message: "กิจกรรมถูกสร้างเรียบร้อยแล้ว", activity: newActivity });
  } catch (error) {
    console.error("Error creating activity:", error);
    res
      .status(500)
      .json({ message: "Something went wrong while creating the activity" });
  }
};

// ✅ GET ALL
activityControllers.getAllActivities = async (req, res) => {
    await Activity.findAll().then((data) => {
    res.send(data);
    })
   .catch((error) => {
      res.status(500).send({
        message:
          error.message || "Something error wheile creating the activities",
      });
    });
};

// ✅ GET BY ID
activityControllers.getById = async (req, res) => {
  const id = req.params.id;
  await Activity.findByPk(id)
    .then((data) => {
      if (!data) {
        res.status(404).send({ message: "No Found activities with id" + id });
      } else {
        res.send(data);
      }
    })
    .catch((error) => {
      res.status(500).send({
        message:
          error.message ||
          "Something error wheile getting the activities" + id,
      });
    });
};

// ✅ UPDATE
activityControllers.updateActivity = async (req, res) => {
  const id = req.params.id;
  const {
    name,
    description,
    type,
    level,
    team_size,
    date,
    location,
    reg_open,
    reg_close,
    contact_name,
    contact_phone,
    contact_email,
    status,
  } = req.body;

  // validate request body
  if (
    !name && !description && !type && !level && !team_size &&
    !date && !location && !reg_open && !reg_close &&
    !contact_name && !contact_phone && !contact_email && !status
  ) {
    return res.status(400).send({ message: "Request body is empty!" });
  }

  try {
    // ใช้ Sequelize update แทน updateActivity
    const [updated] = await Activity.update(
      {
        name,
        description,
        type,
        level,
        team_size,
        date,
        location,
        reg_open,
        reg_close,
        contact_name,
        contact_phone,
        contact_email,
        status,
      },
      { where: { id } }
    );

    if (updated === 1) {
      res.send({ message: "Activity updated successfully!" });
    } else {
      res.status(404).send({
        message: `Cannot update activity with id=${id}. Maybe not found or no changes.`,
      });
    }
  } catch (error) {
    res.status(500).send({
      message: error.message || `Something went wrong while updating activity ${id}`,
    });
  }
};




// ✅ DELETE
activityControllers.deleteById = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    res.status(404).send({ message: "ID is missing " });
    return;
  }
  await Activity.destroy({ where: { id } })
    .then((num) => {
      if (num === 1) {
        res.send({ message: "Activity was delete successful!" });
      } else {
        res.status(404).send({
          message: "Cannot delete activity with id" + id + ".",
        });
      }
    })
    .catch((error) => {
      res.status(500).send({
        message:
          error.message || "Something error wheile delete the activity" + id,
      });
    });
};

// ✅ SEARCH
activityControllers.searchActivities = async (req, res) => {
  try {
    const { name, type, level, status } = req.query;
    const whereClause = {};

    if (name) whereClause.name = { [Op.iLike]: `%${name}%` };
    if (type) whereClause.type = type;
    if (level) whereClause.level = level;
    if (status) whereClause.status = status;

    const activities = await Activity.findAll({ where: whereClause });
    res.status(200).json(activities);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong while searching" });
  }
};

export default activityControllers;