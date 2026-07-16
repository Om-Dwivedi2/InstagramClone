import jwt from "jsonwebtoken";

export const genToken = async (res, user) => {
  try {
    const payload = { id: user._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });

    res.cookie("UserToken", token, {
      secure: true,
      httpOnly: true,
      sameSite: lax,
      maxAge: 1000 * 60 * 60 * 2,
    });
    console.log("Token Created Successfully");
  } catch (error) {
    throw error;
  }
};
