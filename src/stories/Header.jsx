import PropTypes from 'prop-types';

import { Button } from './Button';
import './header.css';

export const Header = ({ user = null, onLogin, onLogout, onCreateAccount }) => (
  <>jjjj
  </>
);

Header.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }),
  onLogin: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired,
  onCreateAccount: PropTypes.func.isRequired,
};
