import { useEffect, useContext } from "react";
import { StoreContext } from "../../app/providers.tsx";
import type { UserRecord } from "../../app/storeTypes";

const UsersPage = () => {
  const { user, UserService } = useContext(StoreContext);
  const usersState = user.users;

  useEffect(() => {
    UserService.getUsers();
  }, []);

  return (
    <>
      <h1>Users</h1>
      {usersState?.isLoading === true && <p>Loading users...</p>}
      <ul>
        {usersState &&
          usersState.isLoading === false &&
          usersState.data &&
          usersState.data.length > 0 &&
          usersState.data.map((u: UserRecord) => (
            <li key={u.id}>
              {u.name} ({u.email})
            </li>
          ))}
      </ul>
    </>
  );
};

export default UsersPage;
