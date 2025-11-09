import baseURL from "./base-api/api"

export const LoginAPI = async (email: string) => {
    try {
        const res = await baseURL.get("/users", {
            params: {
                email: email
            }
        });
        return res.data
    } catch (error) {
        console.log(error)
        throw error
    }
}