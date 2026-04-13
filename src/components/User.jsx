import { useDispatch, useSelector } from "react-redux";
import {
    fetchUsersFailure,fetchUsersload,fetchUsersSuccess
} from "../redux/userSlice"



const User = () => {
    const dispatch = useDispatch();
    const { user, loading, error } = useSelector((state) => state.user);

    const fetchusers = async () => {
        dispatch(fetchUsersload());

        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await res.json();
            dispatch(fetchUsersSuccess(data))
        } catch (err) {
            dispatch(fetchUsersFailure("Something went wrong"));
       }

    }
    return (
        <div>
            <button onClick={fetchusers}>Load Users</button>
             {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            {user.map((u) => (
                <p key={u.id}>{ u.name}</p>
            ))}
        </div>
    )
}

export default User;