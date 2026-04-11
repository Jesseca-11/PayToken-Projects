import { Link, NavLink } from 'react-router-dom';
import '../styles/_furni.scss'
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLogOut } from '../store/authSlice';


const Header = () => {
  const [authOpen, setauthOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null)

  const user = useSelector((state: any) => state.auth.user)
  const dispatch = useDispatch()

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if(
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node)
    ){
         setauthOpen(false)
    }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])


  return (
    <header>
      <nav className="nav-container">
        <div className="logo-header">
          {user && (<p className='welcome-text'>Welcome {user.username} {user.lastname}</p>)}
          <h1>
            Furni
            <span>.</span>
          </h1>
        </div>
        <input type="checkbox" id="check" hidden />
        <label htmlFor="check" className="menu-bar">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="34px"
            viewBox="0 -960 960 960"
            width="34px"
            fill="#fff"
          >
            <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
          </svg>
        </label>

        <div className="nav_wrapper">
          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({isActive}) => (isActive ? "active" : "")}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({isActive}) => (isActive ? "active": "")}>About us</NavLink>
            </li>
            <li>
              <NavLink to="/services" className={({isActive}) => (isActive ? "active": "")}>Services</NavLink>
            </li>
            <li>
              <NavLink to="/blog" className={({isActive}) => (isActive ? "active": "")}>Blog</NavLink>
            </li>
            <li>
              <NavLink to="/shop" className={({isActive}) => (isActive ? "active" : "")} >Shop</NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({isActive}) => (isActive ? "active": "")}>contact us</NavLink>
            </li>
          </ul>

          <div className="nav-icons">
            <div className="nav-auth" ref={dropdownRef}>
            <button className='nav-auth_trigger' onClick={() => setauthOpen(prev => !prev)} aria-label='account menu' aria-expanded={authOpen}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="34px"
                viewBox="0 -960 960 960"
                width="34px"
                fill="#fff"
              >
                <path d="M367-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm296.5-343.5Q560-607 560-640t-23.5-56.5Q513-720 480-720t-56.5 23.5Q400-673 400-640t23.5 56.5Q447-560 480-560t56.5-23.5ZM480-640Zm0 400Z" />
              </svg>
            </button>
            {authOpen && (
              <div className="nav-auth_dropdown">
                {user ? (
                  <>
                 <p className="nav-auth_label">{user.username}</p>
                 <button className='nav-auth_item' onClick={() => {
                  setauthOpen(false),
                  dispatch(setLogOut())
                  }}>Logout</button>
                 </>
              ) : (
                <>
                  <p className="nav-auth_label">My Account</p>
                <Link to='/login' className='nav-auth_item' onClick={() => setauthOpen(false)}>
                <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="currentColor">
                      <path d="M480-120v-80h280v-560H480v-80h280q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H480Zm-80-160-55-58 102-102H120v-80h327L345-622l55-58 200 200-200 200Z"/>
                    </svg>
                    Login
                </Link>
                <Link to='/signup' className='nav-auth_item nav-auth_item-signup' onClick={() => setauthOpen(false)}>
                <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="currentColor">
                      <path d="M480-120v-80h280v-560H480v-80h280q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H480Zm-80-160-55-58 102-102H120v-80h327L345-622l55-58 200 200-200 200Z"/>
                    </svg>
                    Signup
                </Link>
                </>
              )}
                
              </div>
            )}
            </div>
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="34px"
                viewBox="0 -960 960 960"
                width="34px"
                fill="#fff"
              >
                <path d="M223.5-103.5Q200-127 200-160t23.5-56.5Q247-240 280-240t56.5 23.5Q360-193 360-160t-23.5 56.5Q313-80 280-80t-56.5-23.5Zm400 0Q600-127 600-160t23.5-56.5Q647-240 680-240t56.5 23.5Q760-193 760-160t-23.5 56.5Q713-80 680-80t-56.5-23.5ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
