import { HttpError } from "../errors/HttpError.js";

export function errorsHandler(err, req, res, next) {
    if (err instanceof HttpError) {
        return res.status(err.status).json({
            error: { code: err.code, message: err.message, details: err.details }

        })
    }

console.error(err);
    res.status(500).json({
        error:{code:"INTERNAL_ERROR",message:"erreur interne"}
    })


}