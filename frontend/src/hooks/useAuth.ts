import { useMutation } from "@tanstack/react-query"
import { registerUser } from "../api/AuthApi"
import { toast } from "sonner"
import { useAuthStore } from "../stores/useAuthStore"

//useQuery will use with only get api when you get something
//use useMutation for post, put, delete api

export const useRegisterUser = () => {
    const { setAuth } = useAuthStore()
    return useMutation({
        mutationKey: ["auth"],
        mutationFn: registerUser,
        onSuccess: (data) => {
            setAuth(data.data, data.token)
            toast.success("User registered successfully")
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.message || "Something went wrong")
        }
    })
}