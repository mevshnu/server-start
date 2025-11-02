import React, { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl2 } from "../api";
import { apiUrl } from "../api";

const Admin = () => { //react functional component
    const [users, setUsers] = useState([]); // store the users data from below get users function,data is form of array.
    const getUsers = () => {
        axios.get(apiUrl + '/admin/getusers') //fetching data from backend, going to backend and comeback here
            .then(response => { //resopone contain many data,inside that data there is data
                console.log('Users fetched successfully:', response.data);
                setUsers(response.data); // storing data in users variable, which is in form of array
            })
            .catch(error => {
                console.error('There was an error fetching users:', error);
            });
    };

    useEffect(() => {
        getUsers(); // updating users data when page loads in real time
    }, []);

    const handleDeleteUser = (userid) => { //connecting backend and frontend
        axios.post(apiUrl + '/admin/deleteuser', { id: userid }) //sending id to backend
            .then(response => { //resopone contain many data,inside that data there is data
                console.log('User deleted successfully:', response.data);
                alert('User deleted successfully');
                getUsers(); // Refresh the user list after deletion
            })
            .catch(error => {
                console.error('There was an error deleting the user:', error);
            });
    };
    const handleVerifyUser = (userid, verification) => { //connecting backend and frontend
        axios.post(apiUrl + '/admin/verifyuser', { id: userid, verified: verification }) //sending id to backend
            .then(response => { //resopone contain many data,inside that data there is data
                console.log('User verified successfully:', response.data);
                alert('User verified successfully');
                getUsers(); // Refresh the user list after deletion
            })
            .catch(error => {
                console.error('There was an error verifying the user:', error);
            });
    }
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
                                    <th scope="col">id</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">image</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Role</th>
                                    <th scope="col">Verification status</th>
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
                                        <td>
                                            <img
                                                src={apiUrl2 + user.profileimg[0]}
                                                alt={user.name}
                                                className="img-fluid rounded-circle"
                                                style={{ width: "50px", height: "50px" }}
                                            />
                                        </td>
                                        <td>
                                            {user.verified ? (
                                                <span className="badge bg-success">Verified</span>
                                            ) : (
                                                <span className="badge bg-warning text-dark">Unverified</span>
                                            )}
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-secondary"
                                                onClick={() => handleVerifyUser(user._id, user.verified)}>
                                                <i className="bi bi-shield-check"></i>{" "}
                                                {user.verified ? "Unverify" : "Verify"}
                                            </button>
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