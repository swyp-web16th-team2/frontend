import { useMutation } from "@tanstack/react-query"
import { API_POST_SPACE_CREATE } from "../api/api.create.space";

export const useSpaceMutation = () => {

    const key = import.meta.env.VITE_SPACE_QUERY_KEY;

    const { mutateAsync : CreateSpace } = useMutation({
        mutationKey : [key, "create"],
        mutationFn : (param : SPACE_ITEM_PARAM) => API_POST_SPACE_CREATE(param),
        onSuccess() {},
        onError() {}
    })

    return { CreateSpace }
}