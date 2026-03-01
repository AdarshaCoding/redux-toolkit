import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./userSlice";

const User = () => {
  const dispatch = useDispatch();
  const { loading, users, error } = useSelector((store) => store.user);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>Something went wrong!</h1>;
  return (
    <div className="mt-4 border-t border-gray-400">
      <h1 className="text-lg font-bold">Asynchronous Actions : Users</h1>
      <div>
        {users.map((user) => (
          <div key={user.id}>{user.name}</div>
        ))}
      </div>
    </div>
  );
};

export default User;
