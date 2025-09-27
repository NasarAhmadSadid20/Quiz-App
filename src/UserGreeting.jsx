import PropTypes from "prop-types";

function UserGreeting(props) {
  const first = <h2 className="first">Welcome {props.username}</h2>;
  const second = <h2 className="second">Please log in to continue</h2>;

  return( props.isLoggedIn ? first : second)
}

UserGreeting.propTypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string,
};

UserGreeting.defaultProps = {
  isLoggedIn: false,
  username: "Guest",
};

export default UserGreeting;
