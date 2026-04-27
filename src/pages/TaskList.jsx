import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

export default function TaskList() {

    const { tasks } = useContext(GlobalContext);
    console.log("Tasks:", tasks);


    return (
        <>
            <div>
                <h2>LISTA DI TASK</h2>
            </div>
        </>
    )
}