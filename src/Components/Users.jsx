import React, { use, useState } from "react";
import { Link } from "react-router";

const Users = ({ userspromise }) => {
  const initialUsers = use(userspromise);
  const [users, setUsers] = useState(initialUsers);

  const handleAddUseer = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const newUser = { name, email };

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("aftre saving user", data);
        if (data.insertedId) {
          newUser._id = data.insertedId;
          const newUsers = [...users, newUser];
          setUsers(newUsers);
          alert("users Add successfuly");
          e.target.reset();
        }
      });
  };

  const handleDeleteUser = (id) => {
    console.log("delete user", id);
    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("delete response", data);
        if (data.deletedCount) {
          alert("delete successfuly");
          const remainging = users.filter((user) => user._id !== id);
          setUsers(remainging);
        }
      });
  };

  return (
    <div>
      <h3>Users: {users.length}</h3>
      <form onSubmit={handleAddUseer}>
        <input type="text" name="name" /> <br />
        <input type="email" name="email" /> <br />
        <input type="submit" name="Add User" />
      </form>
      <p>----------</p>
      <div>
        {users.map((user) => (
          <p key={user._id}>
             {user.name} : {user.email} {' '} 
             <Link to={`/users/${user._id}`}>Details</Link>{' '}
             <Link to={`/update/${user._id}`}>Edit</Link>{' '}
            <button onClick={() => handleDeleteUser(user._id)}>X</button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
