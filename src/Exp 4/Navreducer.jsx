export default function Navreducer(state="page1",action){
    switch(action.type){
        case "page":
            return action.data;
            default:
            return state;
    }
}