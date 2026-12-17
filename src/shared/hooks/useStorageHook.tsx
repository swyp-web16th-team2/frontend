export const useStorageHook = (storageName : string) => {

    function GetSessionStorage() {
        return sessionStorage.getItem(storageName)??null
    }

    function SetSessionStorage<T>(item : T) {

        const data = typeof item === "string" ? item : JSON.stringify(item);

        sessionStorage.setItem(storageName, data)
    }

    function GetLocalStorage() {
        return localStorage.getItem(storageName)??null
    }

    function SetLocalStorage<T>(item : T) {

        const data = typeof item === "string" ? item : JSON.stringify(item);

        localStorage.setItem(storageName, data)
    }

    function DeleteLocalStorage() {
        localStorage.removeItem(storageName)
    }

    return {
        GetSessionStorage,
        SetSessionStorage,
        GetLocalStorage,
        SetLocalStorage,
        DeleteLocalStorage
    }
}