import {Nav, Navbar, NavLink} from "react-bootstrap";
import {Container} from "react-bootstrap";
import {Link} from "react-router-dom";
import "./Header.css";

const Header = () => {
    return (
        <>
            <Navbar bg="dark" variant="dark">
                <Container>
                    <Navbar.Brand to="/"><strong> Local management system </strong></Navbar.Brand>
                    <Nav className="ml-auto">
                        <NavLink as={Link} to = "/" className="nav-link"> Locals </NavLink>
                        <NavLink as={Link} to = "/postlocal" className="nav-link"> Save Local </NavLink>


                    </Nav>

                </Container>
            </Navbar>

        </>
    )
}

export default Header;