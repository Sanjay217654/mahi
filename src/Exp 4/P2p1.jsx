export default function P2p1({store}){
    function navigation(event){
        store.dispatch({
            type:"page","data":event.currentTarget.getAttribute("val"),
        });
    }
    return(
        <div>
          <a onClick={navigation} val={"Page1"}>Page 1</a> 
          <a onClick={navigation} val={"P2p1"}>Page 2</a>
        <br/>
        <a onClick={navigation} val={"P2p1"}>P2.p1</a>
        <a onClick={navigation} val={"P2p1"}>P2.P2</a>
        This is page2 .page1
        </div>
    );
}