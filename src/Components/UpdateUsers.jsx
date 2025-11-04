import React from "react";
import { useLoaderData } from "react-router";

const UpdateUsers = () => {
  const user = useLoaderData();
  console.log(user);

  const handleUpdaateUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const updatedUser = { name, email };

    fetch(`http://localhost:3000/users/${user._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("after update", data);
        if(data.modifiedCount){
            alert("users updated successfully");
        }
      });
  };

  return (
    <div>
      <h3>Update User</h3>
      <form onSubmit={handleUpdaateUser}>
        <input type="text" name="name" defaultValue={user.name} /> <br />
        <input type="email" name="email" defaultValue={user.email} /> <br />
        <input type="submit" value="Update User" />
      </form>
    </div>
  );
};

export default UpdateUsers;
