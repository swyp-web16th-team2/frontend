"use client"
import ReactDOM from "react-dom";

import { useEffect, useState } from "react";

interface PORTAL extends LAYOUT_CHILD {
    portalId? : string
}

export const Portal = ({ children, portalId = "portal-root" } : PORTAL) => {
    const [isMount, setIsMount] = useState(false);

    useEffect(() => {
        setIsMount(true);
    }, []);

    if (!isMount) return null;

    const elements = document.getElementById(portalId);
    
    if (!elements) return null;

    return ReactDOM.createPortal(children, elements);
};
