import React from 'react';

//function Child({changeUser,a,b})  {
  // function Child({changeUser,a,b})
function Child(props)  { // propos is properties
  const changeFun = () => {
    const name = document.getElementById("idname").value;
    const salary = document.getElementsByName("tb")[0].value;
    const location = document.getElementsByName("tb")[1].value;

    //changeUser(name, salary, location);
    props.changeUser(name, salary, location)
  }

  return (
    <div>
      <div>
        Name: <input type="text" id="idname" /> <br />
        Salary: <input type="text" name="tb" /> <br />
        Location: <input type="text" name="tb" /> <br />
      </div>
      <button onClick={changeFun}>Update User</button>
      {/* {a}-{b} */}
      <br></br>
    {props.a}-{props.b}

      {/* Assuming props.a and props.b are defined */}
     
    </div>
  );
}

export default Child;