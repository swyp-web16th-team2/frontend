import { useMutation } from "@tanstack/react-query"
import { API_PUT_TASTES } from "../../taste/api/api.put.tastes"

import { HTTPError } from "ky";
import { useParams } from "react-router-dom";

export const useSetTasteMutation = () => {

    const { roomId } = useParams();

    const { mutateAsync : SetTastes } = useMutation({
        mutationKey : ["tastes","put", roomId],
        mutationFn : (params : PARAMS.PUT_TASTES) => API_PUT_TASTES(roomId as string, params),
        onError(error) {
            if (error instanceof HTTPError) {
                throw error.data
            }

        },
    })
    
    return { SetTastes }
}