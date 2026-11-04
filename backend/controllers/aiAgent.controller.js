import { callChat, callExplain, callFeedback, callHint, callSteps } from "../services/aiServices.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asynchandler.js";

const getExplanation = asyncHandler(async(req ,res)=>{
    const {concept , topic} = req.body;

    const response = await callExplain(concept , topic);
   return  res.status(200).json(
        new ApiResponse(200 , response , "explanation done")
    )
})

const getHint = asyncHandler(async(req , res)=>{
    const {problem , student_code} = req.body;

    const response = await callHint(problem , student_code);
    return res.status(200).json(
        new ApiResponse(200 , response , "Hint done")
    )
})

const getFeedback = asyncHandler(async(req , res)=>{
    const {code , problem} = req.body;

    const response = await callFeedback(code , problem);
    return res.status(200).json(
        new ApiResponse(200 , response , "feedback done")
    )
})

const getSteps = asyncHandler(async(req , res)=>{
    const {data , problem} = req.body;

    const response = await callSteps(data , problem);
    return res.status(200).json(
        new ApiResponse(200 , response , "steps done")
    )
})

const getChat = asyncHandler(async(req , res)=>{
    const {message , history} = req.body;

    const response = await callChat(message , history);
    return res.status(200).json(
        new ApiResponse(200 , response , "chat done")
    )
})


export {getExplanation , getFeedback , getHint , getSteps ,getChat}

