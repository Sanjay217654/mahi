export default function Page1({store}){
    function navigation(event){
        store.dispatch({
            type: "page","data": event.currentTarget.getAttribute("val"),});
    }
    return (
        <div>
            <a onClick={navigation} val={"Page1"}>Page1</a>
            <a onClick={navigation} val={"P1p2"}>Page1</a>
            
            <br />
            <br />
            <br />
            This is Page1


        </div>
    );
}