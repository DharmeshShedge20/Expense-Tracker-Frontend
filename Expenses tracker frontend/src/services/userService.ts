import { apiCall } from "@/utils/apiService"

export const getTransactions = async() => {
    const response:any = await apiCall("GET", "/transactions");
    return response;
}

export const addTransaction = async(data: any) => {
const response = await apiCall("POST", "/transactions", data);
return response;
} 

export const updateTransaction = async(id: number, data: any) => {
    const response = await apiCall("PUT", `/transactions/${id}`, data)
    return response;
}
export const deleteTransaction = async(id: string) => {
    const response = await apiCall("DELETE", `/transactions/${id}`)
    return response;
}
