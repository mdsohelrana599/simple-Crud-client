import React from "react";
import { useLoaderData } from "react-router";

const UsersDetail = () => {
  const user = useLoaderData();
  console.log(user);
  return (
    <div>
      <h3>Users Details</h3>
      <h5>{user.name}</h5>
      <p>{user.email}</p>
          </div>
  );
};

export default UsersDetail;
