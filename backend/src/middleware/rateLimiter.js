import ratelimit from "../config/upstash.js";

const rateLimiter=async (req,res,next)=>{
    try {

        // in a real world you put the userId as your key 
        const {success} = await ratelimit.limit("My-rate-limit");

        if(!success){
            return res.status(429).json({
                message:"Too many request,please try again later"
            })
        }
        next();
    } catch (error) {
        console.log("Rate limit error",error);
        next(error);
    }
}

export default rateLimiter