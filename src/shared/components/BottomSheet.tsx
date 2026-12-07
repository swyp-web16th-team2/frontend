import { useRef } from "react";
import { twMerge } from "../util/twMerge"

export const BottomSheet = ({ className, children } : CLASS_APPEND_COMPONENT) => {
    
    const sheetRef = useRef<{
        currentHeight : number,
        isDown : boolean,
        sheet : HTMLElement | null,
        button : HTMLButtonElement | null,
        list : HTMLUListElement | null
    }>({
        currentHeight : 352,
        isDown : false,
        sheet : null,
        button : null,
        list : null
    });

    function OnStartSheetCallback(e : React.MouseEvent<HTMLElement>) {

        const button = sheetRef.current.button;

        if(!button) return

        if(!button.contains(e.target as HTMLElement)) return

        sheetRef.current.isDown = true;
    }

    function OnMoveSheetCallback(e : React.MouseEvent<HTMLElement>) {

        const sheet = sheetRef.current;

        if(!sheet.sheet) return
        if(!sheet.isDown) return

        const minHeight = 352;
        const maxHeight = innerHeight-(innerHeight/8.9);
        const nextHeight = sheet.currentHeight - e.movementY;
        
        sheet.currentHeight = Math.max(minHeight, Math.min(maxHeight, nextHeight));

        sheet.sheet.style.height = `${sheet.currentHeight}px`;
    }

    function OnEndSheetCallback() {
        sheetRef.current.isDown = false;
    }

    return (
        <div 
            onMouseDown={OnStartSheetCallback}
            onMouseMove={OnMoveSheetCallback}
            onMouseUp={OnEndSheetCallback}
            onMouseLeave={OnEndSheetCallback}
            className={twMerge("absolute top-0 left-0 w-full h-full z-2",className??"")}
        >
            {children}
        </div>
    )
}