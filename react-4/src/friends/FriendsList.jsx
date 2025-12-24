import friends from '../data/friends.json'
import css from '../friends/FriendList.module.css'
const FriendList = () => {
    return (
        <>
            <ul className={css.friendlist}>


                {friends.map((friend =>

                    <li className={css.friend} key={friend.id}>{friend.name}
                        <img className={css.img} src={friend.avatar} alt="" />
                        {friend.isOnline ? (
                            <span className={css.online}></span>
                        ) : <span className={css.offline}></span>}
                    </li>
                ))}
            </ul>
        </>
    )
}
export default FriendList