import React, { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../api";

const Admin = () => {
    const [users, setUsers] = useState([]); // State to hold user data
    const getUsers = () => {
        axios.get(apiUrl +'/admin/getusers') //fetching data from backend
            .then(response => {
                console.log('Users fetched successfully:', response.data);
                setUsers(response.data); // Update state with fetched users
            })
            .catch(error => {
                console.error('There was an error fetching users:', error);
            });
    };

    useEffect(() => {
        getUsers(); // Fetch users when component mounts
    }, []);

    const handleDeleteUser = (userid) => { //connecting backend and frontend
        axios.post(apiUrl +'/admin/deleteuser', { id: userid }) //sending id to backend
            .then(response => {
                console.log('User deleted successfully:', response.data);
                alert('User deleted successfully');
                getUsers(); // Refresh the user list after deletion
            })
            .catch(error => {
                console.error('There was an error deleting the user:', error);
            });
    };

    return (
        <div className="container my-5">
            <h1 className="mb-4 text-center">Admin Dashboard</h1>

            {/* Card Wrapper */}
            <div className="card shadow">
                <div className="card-body">
                    <h5 className="card-title mb-3">Users List</h5>
                    <div className="table-responsive">
                        <table className="table table-bordered table-hover align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Role</th>
                                    <th scope="col" className="text-center">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, index) => ( //mapping through users array to display data
                                    <tr key={user._id}>
                                        <td>{index + 1}</td>
                                        <td className="fw-semibold">{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className="badge bg-primary">{user.role}</span>
                                        </td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-info me-2">
                                                <i className="bi bi-pencil-square"></i> Edit
                                            </button>
                                            <button className="btn btn-sm btn-danger"
                                                onClick={() => handleDeleteUser(user._id)}>
                                                <i className="bi bi-trash"></i> Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;