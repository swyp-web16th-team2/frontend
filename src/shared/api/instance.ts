import ky from "ky"

export const CLIENT_API = ky.create({
    prefix : "http://localhost:8888",
    // credentials : "include",
    timeout : 10000,
    hooks : {
        beforeRequest : [
            async ({ request }) => {
                return request
            }
        ],
        beforeError : [
            async ({ error }) => {
                return error
            }
        ],

        afterResponse : [
            async ({ response }) => {
                return response
            }
        ]
    }
})