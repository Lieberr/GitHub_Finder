import { CiClock1 } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";

type RecentsSearchsProps = {
    users: string[];
    onSelect: (username: string) => void
}

const RecentsSearchs = ({users, onSelect}: RecentsSearchsProps) => {
    return(
        <div className="recent-searches">
                    <div className="recent-header">
                        <CiClock1 />
                        <h3>Recent Searches</h3>
                    </div>
                    <ul>
                        {users.map((user) => (
                            <li key={user}>
                                <button onClick={() => onSelect(user)}>
                                    <FaRegUser className="user-icon"/>
                                    {user}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
    )
}


export default RecentsSearchs