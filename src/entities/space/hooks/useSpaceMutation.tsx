import { useMutation } from "@tanstack/react-query"
import { API_POST_SPACE_CREATE } from "../api/api.create.space";

import { HTTPError } from "ky";

export const useSpaceMutation = () => {

    const key = import.meta.env.VITE_SPACE_QUERY_KEY;

    // const profileQueryKey = import.meta.env.VITE_PROFILE_QUERY_KEY;

    const { mutateAsync : CreateSpace } = useMutation({
        mutationKey : [key, "create"],
        mutationFn : (param : API_POST_SPACE_CREATE_PARAMS) => API_POST_SPACE_CREATE(param),
        // async onSuccess(data, _, __, context) {

        //     // await context.client.setQueryData([profileQueryKey], data?.profile);

        // },
        async onError(error) {
            if (error instanceof HTTPError) {
                throw error.data
            }

        },
    })

    return { CreateSpace }
}
