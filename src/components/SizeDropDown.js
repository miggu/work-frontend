import React , {useContext} from 'react'
import ProfileContext from "../context/ProfileContext";



const SizeDropDown = () => {

  const {
    profile: { shoe_size }
  } = useContext(ProfileContext);

    const userSize = Number(shoe_size);

  return (
    <div className="size-dropdown">
      <div className="size-dropdown-area">
        <span className="text--small text--light-gray">SIZE</span>
        <span className="size-dropdown-touch">{userSize ? userSize : "?"}</span>
      </div>
    </div>
  );
}

export default SizeDropDown
