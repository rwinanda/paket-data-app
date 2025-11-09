import baseURL from "./base-api/api"

export const GetAllPackageAPI = async () => {
    try {
        const res = await baseURL.get("/package");
        return res.data
    } catch (error) {
        console.log(error)
        throw error
    }
}
