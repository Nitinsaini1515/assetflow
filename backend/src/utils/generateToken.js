import jwt from "jsonwebtoken"
const generateAccessToken = (user)=>{
return jwt.sign({
  id:user._id,
  role:user.role,
  department:user.department||null
},
process.env.ACCESS_TOKEN_SECRET,
{
  expiresIn:process.env.ACCESS_TOKEN_EXPIRY||"12hr"
}
)
}
export {generateAccessToken}