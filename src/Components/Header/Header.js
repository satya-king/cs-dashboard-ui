import * as DBT from "react-bootstrap";
import { BiArrowBack, BiLock } from "react-icons/bi";
import { FiHome, FiPower } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import Swal from "sweetalert2";
import { errorAlertWithRedirection } from "../../Services/CommonServices/CommonAjaxApiUtils";
import { ClearLocalStorage, showNotification } from "../../Services/CommonServices/commonFunctions";
import masterService from "../../Services/CommonServices/masterService";
import { CHANGE_PASSWORD_UI_URL, LOGIN_DASHBOARD_URL, LOGIN_DOMAIN } from "../utils/URL/UIURLS";
import '../../Assets/Styles/dbt.css';

const Header = () => {
  const history = useHistory()
  const dispatch = useDispatch()


  function signOut() {

    Swal.fire({
      text: "Are You Sure Want to Sign Out?",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes'
    }).then((result) => {
      if (result.isConfirmed) {
        let refreshToken = localStorage.getItem("refreshToken")
        masterService.logout(refreshToken).then(res => {
          if (res?.status === 200) {
            showNotification('success', res?.data)
            ClearLocalStorage()
            window.location.href = LOGIN_DOMAIN
            // window.location.href = TOKEN_REMOVER_URL
          }
        })

      }
    })
  }

  function toHome() {
    window.location.href = LOGIN_DASHBOARD_URL;
  }
  function toGoBack() {
    if (localStorage.getItem('token') === null) {
      errorAlertWithRedirection('Session Expired!. Please login  to Continue')
    }
    else {
      history.goBack()
    }
  }
  function ChangePassword() {
    window.location.href = CHANGE_PASSWORD_UI_URL
  }
  return (
    <DBT.Container fluid>
      <DBT.Row>
        <DBT.Navbar collapseOnSelect expand="lg" fixed="top" className="HERB-Top-Nav" style={{ posistion: "fixed", top: "0px" }} >
          <DBT.Navbar.Brand >
            <img
              src="../DBT.svg"
              width="210"
              height="40"
              className="d-inline-block align-top"
              alt="AP-DBT"
            />
          </DBT.Navbar.Brand>
          <DBT.Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <DBT.Navbar.Collapse id="responsive-navbar-nav">
            <DBT.Nav className="me-auto"></DBT.Nav>
            <DBT.Nav>
              <DBT.Nav.Link onClick={toGoBack} className="icon-size-header"><BiArrowBack /> </DBT.Nav.Link>
              <DBT.Nav.Link onClick={toHome} className="icon-size-header text-right"><FiHome /></DBT.Nav.Link>
              <DBT.NavDropdown
                className="header-dropdown-setting"
                title={localStorage.getItem("loginName") || ''}

                id="basic-nav-dropdown">
                <DBT.NavDropdown.Item onClick={ChangePassword}>
                  <BiLock size={25} onClick={ChangePassword} /> Change Password
                </DBT.NavDropdown.Item>
                <DBT.NavDropdown.Item onClick={signOut}>
                  <FiPower size={23} onClick={signOut} /> Sign Out
                </DBT.NavDropdown.Item>
              </DBT.NavDropdown>
            </DBT.Nav>
          </DBT.Navbar.Collapse>
        </DBT.Navbar>
      </DBT.Row>
    </DBT.Container>
  );
}
export default Header;