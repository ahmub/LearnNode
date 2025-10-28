import User from "../models/User.js";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

export const createUser = async (req, res) => {
  try {
    console.log("Request Body:", req.body); // Debugging line
    const { name, email, age } = req.body;
    const user = new User({ name, email, age });
    console.log("A");
    await user.save();
    console.log("B");
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: "Error creating usersss" });
  }
};


export const deleteUser = async (req, res) => {
  console.log("Delete User Called", req.params);
  try {
    const { id } = req.params; // get the user ID from the URL
    const user = await User.findByIdAndDelete(id); // delete by ID

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.log("ddddd")
    console.error("❌ Error deleting user:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteManyUsers = async (req, res) => {
  console.log("Delete Many Users Called", req.body);
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: "Please provide an array of user IDs to delete." });
    }

    const result = await User.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "No users found with the provided IDs." });
    }

    res.status(200).json({
      message: `Successfully deleted ${result.deletedCount} user(s).`,
    });
  } catch (err) {
    console.error("❌ Error deleting multiple users:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params; // user id from URL
    const updates = req.body;  // fields to update (e.g., { name: "New Name" })

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: updates },  // only update provided fields
      { new: true, runValidators: true } // return updated doc, validate schema
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("❌ Error updating user:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
