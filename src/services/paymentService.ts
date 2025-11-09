import baseURL from "./base-api/api"

export const GetPaymentService = async () => {
    try {
        const res = await baseURL.get("/payment");
        return res.data
    } catch (error) {
        console.log(error)
        throw error
    }
}
