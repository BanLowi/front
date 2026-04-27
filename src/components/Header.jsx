import { NavLink } from "react-router-dom"

export default function Header() {

    return (
        <>
            <header>
                <nav>
                    <NavLink path="/" >Task List</NavLink>
                    <NavLink path="/add">Add Task</NavLink>
                </nav>

            </header>
        </>
    )
}