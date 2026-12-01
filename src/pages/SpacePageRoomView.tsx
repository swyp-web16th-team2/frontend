// import { useParams } from "react-router-dom"
import { LayerMyTasteSave } from "@/widgets/Layer.MyTasteSave";

const SpacePageRoomView = () => {

    // const { roomId, userId } = useParams();

    // mockup.profiles.find(el => el.id === userId);
    
    return (
        <>
            <h1 className="sr-only">스페이스 방</h1>
            <LayerMyTasteSave/>
            생성한 모임 방
        </>
    )
}

export default SpacePageRoomView