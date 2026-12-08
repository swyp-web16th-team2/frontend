import { useMutation } from "@tanstack/react-query"
import { API_PUT_SET_TASTES } from "../api/api.set.tastes"

import { HTTPError } from "ky";
import { useParams } from "react-router-dom";

export const useSetTasteMutation = () => {

    const { roomId } = useParams();

    const { mutateAsync : SetTastes } = useMutation({
        mutationKey : ["tastes","put", roomId],
        mutationFn : (params : SET_TASTES_PARAMS) => API_PUT_SET_TASTES(roomId as string, params),
        onError(error) {
            if (error instanceof HTTPError) {
                throw error.data
            }

        },
    })
    
    return { SetTastes }
}