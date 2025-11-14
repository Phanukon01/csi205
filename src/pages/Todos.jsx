import { useEffect, useState, useRef } from "react";

import { Badge, Button, Form, Table } from "react-bootstrap";

import { fetchTodos } from "../data/todos";

import Modal from 'react-bootstrap/Modal';

const Todos = () => {
    // ------------------------
    // | v
    // [fetchTodos] -> todosRaw -> [filters] -> todos -> [pagination] -> view
    //              onlyWaiting ->

    const [todosRaw, setTodosRaw] = useState([]);
    const [todos, setTodos] = useState([]);

    const [onlyWaiting, setOnlyWaiting] = useState(false);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const [curPage, setCurPage] = useState(1);
    const [numPages, setNumPages] = useState(3);

    // Modal
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const newIdRef = useRef();
    const newTitleRef = useRef();


    useEffect(() => {
        setTodosRaw(fetchTodos());
    }, []); //load

    useEffect(() => {
        // console.log(todosRaw);

        if (onlyWaiting) {
            // filter only waiting (completed is false)
            setTodos(
                todosRaw.filter((todo) => {
                    return !todo.completed;
                })
            );
        } else {
            // show all
            setTodos(todosRaw);
        }

        // bypass filters
    }, [todosRaw, onlyWaiting]);

    //..    todos -> [x] -> numpagas -> [x] -> curPage
    // itemPerPage ->

    //   useEffect(() => {
    //     console.log("onlyWaiting: " + onlyWaiting);
    //   }, [onlyWaiting]);

    useEffect(() => {
        setNumPages(Math.ceil(todos.length / itemsPerPage));

        // console.log(`itempsPerPage: ${itemsPerPage}`);
    }, [todos, itemsPerPage]);

    useEffect(() => {
        if (numPages <= 0) setCurPage(0);
        else if (curPage > numPages) setCurPage(numPages);
        else if (curPage === 0) setCurPage(1);
    }, [numPages]);

    const waitingClicked = (id) => {
        // change completed => ture
        console.log(id);

        todosRaw.find((todo) => todo.id === id).completed = true;

        setTodosRaw([...todosRaw]);
    };

    const deleteClicked = (id) => {
        //....

        setTodosRaw(todosRaw.filter((todo) => todo.id !== id));
    };

    const saveClicked = (id, title) => {
        console.log(id, title)
        if (title.trim() !== '') {
            // save
            const newTodo = {
                userId: 1,
                id,
                title,
                completed: false,
            }

            setTodosRaw([...todosRaw, newTodo])
        }


        //...

        handleClose()
    }

    return (
        <>
            {/* Modal */}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <div className="bi bi-plus text-white bg-primary fs-3 text-center rounded-1" style={{ width: "80px" }}></div>
                    <Modal.Title>Add Todo</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>

                        <Form.Group style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Form.Label style={{ margin: 0 }}>ID:</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="id:"
                                autoFocus
                                value={todosRaw.reduce((prev, todo) => todo.id > prev ? todo.id : prev, -1) + 1}
                                disabled
                                ref={newIdRef}
                                className="w-25"
                            />
                        </Form.Group>

                        <Form.Group
                            className="mb-3"
                            controlId="exampleForm.ControlTextarea1"
                        >
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                placeholder='สร้างสิ่งที่ต้องทำใหม่'
                                rows={3}
                                ref={newTitleRef}
                            />
                        </Form.Group>

                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancal
                    </Button>
                    <Button variant="primary" onClick={() => {
                        saveClicked(Number(newIdRef.current.value), newTitleRef.current.value
                        )
                    }}>
                        Save
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Modal End */}



            {/* filters */}
            <div className="d-flex align-items-center justify-content-between mt-2">
                <div className="d-flex align-items-center">
                    <Form.Check // prettier-ignore
                        type="switch"
                        id="custom-switch"
                        // label='Show only waiting'
                        onChange={(e) => setOnlyWaiting(e.target.checked)}
                    />
                    <label htmlFor="custom-switch">
                        Show only&nbsp;
                        <Button variant="warning" style={{ pointerEvents: "none" }}>
                            waiting&nbsp;<i className="bi bi-clock"></i>
                        </Button>
                    </label>
                </div>
                <Form.Select
                    aria-label="Default select example"
                    className="w-25 "
                    onChange={(e) => setItemsPerPage(e.target.value)}
                    value={itemsPerPage}

                >
                    <option value={5} className="">5 items per page</option>
                    <option value={10} className="">10 items per page</option>
                    <option value={50} className="">50 items per page</option>
                    <option value={100} className="">100 items per page</option>
                </Form.Select>
            </div>

            {/* table */}
            <div className="mt-2">
                <Table striped hover>
                    <thead className="table-dark">
                        <tr>
                            <th className="text-center" style={{ width: "4rem" }}>
                                ID
                            </th>
                            <th className="text-center">Title</th>
                            <th className="text-end" style={{ width: "12rem" }}>
                                Completed&nbsp;
                                <Button onClick={handleShow}>
                                    <i className="bi bi-plus"></i>
                                </Button>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            // start = (curPage - 1) x item PerPage =  0  index เริ่ม 0
                            // stop = curPage x itemsperPage - 1 = 4

                            todos
                                .filter((todo, index) => {
                                    return (
                                        index >= (curPage - 1) * itemsPerPage &&
                                        index <= curPage * itemsPerPage - 1
                                    );
                                })

                                .map((todo) => {
                                    return (
                                        <tr key={todo.id}>
                                            <td className="text-center">
                                                <Badge bg="secondary">{todo.id}</Badge>
                                            </td>
                                            <td>{todo.title}</td>
                                            <td className="text-end">
                                                {todo.completed ? (
                                                    <Badge bg="success">
                                                        done&nbsp;<i className="bi bi-check"></i>
                                                    </Badge>
                                                ) : (
                                                    <Button
                                                        variant="warning"
                                                        onClick={() => {
                                                            waitingClicked(todo.id);
                                                        }}
                                                    >
                                                        waiting&nbsp;<i className="bi bi-clock"></i>
                                                    </Button>
                                                )}
                                                &nbsp;
                                                <Button
                                                    variant="danger"
                                                    onClick={() => deleteClicked(todo.id)}
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })
                        }
                    </tbody>
                </Table>
            </div>

            {/* page control */}
            <div className="text-center mt-2">
                <Button
                    variant="outline-primary"
                    onClick={() => setCurPage(1)}
                    disabled={curPage <= 1}
                >
                    First
                </Button>
                &nbsp;
                <Button
                    variant="outline-primary"
                    onClick={() => curPage > 1 && setCurPage((p) => p - 1)}
                    disabled={curPage <= 1}
                >
                    Previous
                </Button>
                &nbsp;
                <span>
                    {curPage}&nbsp;/&nbsp;{numPages}
                </span>
                &nbsp;
                <Button
                    variant="outline-primary"
                    onClick={() => curPage < numPages && setCurPage((p) => p + 1)}
                    disabled={curPage >= numPages}
                >
                    Next
                </Button>
                &nbsp;
                <Button
                    variant="outline-primary"
                    onClick={() => {
                        setCurPage(numPages);
                    }}
                    disabled={curPage >= numPages}
                >
                    Last
                </Button>
            </div>
        </>
    );
};
export default Todos;
