import moment from "moment";
import React, { useContext } from "react";
import { mainContext2 } from "./FormDetails";
// import "./FormDetails.css";

function CardCollection() {
  const {
    data,
    setData,
    setUserDetails,
    setSelectValue,
    setLanguages,
    setFileKey,
  } = useContext(mainContext2);

  const handleDelete = (index) => {
    const update = data.filter((_, i) => i !== index);
    setData(update);
    setUserDetails({
      name: "",
      mobile: "",
      email: "",
      dateOfBirth: "",
      editIndex: null,
    });
    setSelectValue("");
    setLanguages([]);
    setFileKey(Date.now());
  };

  const handleEdit = (index) => {
    const selectedUser = data[index];

    setUserDetails({
      name: selectedUser.name,
      mobile: selectedUser.mobile,
      email: selectedUser.email,
      dateOfBirth: moment(
        selectedUser.dateOfBirth,
        "DD MMMM YYYY"
      ).format("YYYY-MM-DD"),
      editIndex: index,
    });

    setSelectValue(selectedUser.gender);
    setLanguages(selectedUser.languages);
  };

  return (
    <div className="card-container">
      {data.map((user, index) => (
        <div className="user-card" key={index}>
          <div className="image-wrapper">
            <img className="profile-img" src={user.photo} alt="profile" />
          </div>

          <p>Name : {user.name}</p>
          <p>Mobile : {user.mobile}</p>
          <p>Email ID : {user.email}</p>
          <p>Date Of Birth : {user.dateOfBirth}</p>
          <p>Gender : {user.gender}</p>
          <p>Knowning Languages : {user.languages.join(", ")}</p>

          <div className="card-buttons">
            <button
              className="edit-btn"
              onClick={() => handleEdit(index)}
            >
              Edit
            </button>
            <button
              className="delete-btn"
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardCollection;