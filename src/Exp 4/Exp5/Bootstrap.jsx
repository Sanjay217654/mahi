import React from "react";
  export default function Bootstrap(){
    return(
        <>
        <div>
            <tb>
                <th>Login</th>
                <tr></tr>
                <tr><td>
                    <label for="name">Name: </label> 
                    <input type="text" id="name" name="enter name"/>
                </td></tr>
                <tr><td>
                    <label for="password">Password: </label>
                <input type="password" class="form-control" name="enter password"/></td></tr>
                <tr><td><div id="buttons">
                <button input type="text" className="btn btn-outline-success" >SUBMIT</button>
                </div>
                    </td></tr>
                    
            </tb>
        </div>
        </>
    )
  }