import { useLocation, useNavigate } from "react-router-dom"

export const useNavigateHook = () => {

    const navigation = useNavigate();

    const location = useLocation();

    return { navigation, pathname : location.pathname }
}