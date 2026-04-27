import { NavLink } from "react-router-dom"

export default function Header() {

    return (
        <>
            <header>
                <nav>
                    <NavLink to="/" className="btn">Task List</NavLink>
                    <NavLink to="/add" className="btn">Add Task</NavLink>
                </nav>

            </header>
        </>
    )
}