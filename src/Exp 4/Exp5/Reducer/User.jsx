import React from "react";
import axios from "axios";
export default function User()
{
    var result = "nothing";
    axios.get("https://reqres.in/api/users", {}).then((res) => {  //res=>result 
    result = res.data.data;
    console.log(result);

});

return(
    <>
    <div>
        this is user page;
        <br>
        </br>
        {result}
    </div>
    </>
);

}