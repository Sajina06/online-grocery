import { apiClient } from "@/lib/api-client";
import { extractErrorMessage } from "@/lib/utils";
import type { User } from "@/types/user";
import { useMutation } from "@tanstack/react-query";

type Loginpayload = {
    email:string;
    password:string;
};

type LoginResponse = {
    user:User;
};

export default function useLogin(){
    return useMutation({
        mutationKey:["login"],
        mutationFn:LoginUser,
    });
}

async function LoginUser(data:Loginpayload):Promise<LoginResponse>{
    try{
        
        const response = await apiClient.post<{user : LoginResponse}>("/api/auth/login",data);
        return response.data.user;
    }
    catch(error){
        throw new Error(extractErrorMessage(error) );
    }
}